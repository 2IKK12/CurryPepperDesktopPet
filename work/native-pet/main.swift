import AppKit
import WebKit

final class PetWindow: NSPanel {
    override var canBecomeKey: Bool { true }
    override var canBecomeMain: Bool { false }
}

final class AppDelegate: NSObject, NSApplicationDelegate, WKNavigationDelegate, WKScriptMessageHandler {
    private var window: PetWindow!
    private var webView: WKWebView!
    private var statusItem: NSStatusItem!
    private var overlayFrame: CGRect = .zero
    private var globalMouseMonitor: Any?
    private var localMouseMonitor: Any?
    private var lastHitTestAt: TimeInterval = 0
    private var lastMouseRecordAt: TimeInterval = 0

    func applicationDidFinishLaunching(_ notification: Notification) {
        NSApp.setActivationPolicy(.accessory)
        makeWindow()
        makeStatusMenu()
        loadWebPrototype()
        installMousePassthroughMonitor()
        installWakeRecoveryObservers()
    }

    private func makeWindow() {
        let screen = NSScreen.main?.frame ?? CGRect(x: 0, y: 0, width: 1440, height: 900)
        overlayFrame = screen

        let config = WKWebViewConfiguration()
        config.preferences.javaScriptCanOpenWindowsAutomatically = false
        config.userContentController.add(self, name: "petDrag")
        config.userContentController.add(self, name: "petControl")
        if #available(macOS 10.12, *) {
            config.mediaTypesRequiringUserActionForPlayback = []
        }

        webView = WKWebView(frame: CGRect(x: 0, y: 0, width: screen.width, height: screen.height), configuration: config)
        webView.navigationDelegate = self
        webView.setValue(false, forKey: "drawsBackground")
        webView.autoresizingMask = [.width, .height]

        window = PetWindow(
            contentRect: screen,
            styleMask: [.borderless, .nonactivatingPanel],
            backing: .buffered,
            defer: false
        )
        window.title = "咖喱胡椒桌宠"
        window.contentView = webView
        window.isReleasedWhenClosed = false
        window.isOpaque = false
        window.backgroundColor = .clear
        window.hasShadow = false
        window.level = .floating
        window.collectionBehavior = [.canJoinAllSpaces, .fullScreenAuxiliary, .stationary, .ignoresCycle]
        window.ignoresMouseEvents = true
        window.orderFrontRegardless()
    }

    private func installMousePassthroughMonitor() {
        let mask: NSEvent.EventTypeMask = [.mouseMoved, .leftMouseDragged, .leftMouseDown, .leftMouseUp, .rightMouseDown, .otherMouseDown]
        globalMouseMonitor = NSEvent.addGlobalMonitorForEvents(matching: mask) { [weak self] event in
            self?.updateMousePassthrough(for: event)
        }
        localMouseMonitor = NSEvent.addLocalMonitorForEvents(matching: mask) { [weak self] event in
            self?.updateMousePassthrough(for: event)
            return event
        }
    }

    private func updateMousePassthrough(for event: NSEvent) {
        guard window != nil, webView != nil, !window.isMiniaturized, window.isVisible else { return }
        let eventTime = event.timestamp
        if event.type == .leftMouseDown || event.type == .rightMouseDown || event.type == .otherMouseDown {
            if eventTime - lastMouseRecordAt > 0.04 {
                lastMouseRecordAt = eventTime
                webView.evaluateJavaScript("window.petApp?.recordActivity('mouse')", completionHandler: nil)
            }
        }

        if event.type == .leftMouseDragged && !window.ignoresMouseEvents {
            window.ignoresMouseEvents = false
            return
        }

        let now = ProcessInfo.processInfo.systemUptime
        if now - lastHitTestAt < 0.035 { return }
        lastHitTestAt = now

        let mouse = NSEvent.mouseLocation
        guard overlayFrame.contains(mouse) else {
            window.ignoresMouseEvents = true
            return
        }

        let webX = mouse.x - overlayFrame.minX
        let webY = overlayFrame.maxY - mouse.y
        let js = "window.petApp?.trackMouse(\(Int(webX)), \(Int(webY))); Boolean(window.petApp?.hitTest(\(Int(webX)), \(Int(webY))))"
        webView.evaluateJavaScript(js) { [weak self] result, _ in
            guard let self else { return }
            let shouldCapture = (result as? Bool) == true
            self.window.ignoresMouseEvents = !shouldCapture
        }
    }

    private func loadWebPrototype() {
        guard let url = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "web") else {
            showMissingResourcePage()
            return
        }
        var components = URLComponents(url: url, resolvingAgainstBaseURL: false)
        components?.queryItems = [URLQueryItem(name: "mode", value: "desktop")]
        let loadURL = components?.url ?? url
        let directory = url.deletingLastPathComponent()
        webView.loadFileURL(loadURL, allowingReadAccessTo: directory)
    }

    private func showMissingResourcePage() {
        webView.loadHTMLString(
            """
            <!doctype html>
            <meta charset="utf-8">
            <body style="font-family:-apple-system,BlinkMacSystemFont,sans-serif;padding:32px">
              <h1>资源缺失</h1>
              <p>没有找到内置的 cat-desktop-pet-app/index.html。</p>
            </body>
            """,
            baseURL: nil
        )
    }

    private func makeStatusMenu() {
        statusItem = NSStatusBar.system.statusItem(withLength: NSStatusItem.variableLength)
        statusItem.button?.title = "🐾"
        statusItem.button?.toolTip = "咖喱胡椒桌宠：控制和统计"

        let menu = NSMenu()
        let showItem = NSMenuItem(title: "显示桌宠", action: #selector(showWindow), keyEquivalent: "o")
        let hideItem = NSMenuItem(title: "隐藏桌宠", action: #selector(hideWindow), keyEquivalent: "h")
        let statsItem = NSMenuItem(title: "查看统计", action: #selector(showStats), keyEquivalent: "d")
        let accessoryItem = NSMenuItem(title: "配饰衣柜", action: #selector(showAccessories), keyEquivalent: "a")
        let pomodoroItem = NSMenuItem(title: "番茄钟", action: #selector(showPomodoro), keyEquivalent: "n")
        let todoItem = NSMenuItem(title: "打开便签", action: #selector(showTodo), keyEquivalent: "t")
        let dataItem = NSMenuItem(title: "猫咪数据栏", action: #selector(showData), keyEquivalent: "i")
        let curryItem = NSMenuItem(title: "切换到咖喱", action: #selector(showCurry), keyEquivalent: "1")
        let pepperItem = NSMenuItem(title: "切换到胡椒", action: #selector(showPepper), keyEquivalent: "2")
        let feedItem = NSMenuItem(title: "喂食", action: #selector(feed), keyEquivalent: "f")
        let duoItem = NSMenuItem(title: "开启/关闭双猫模式", action: #selector(toggleDuo), keyEquivalent: "b")
        let modeItem = NSMenuItem(title: "自由/专注模式", action: #selector(toggleMode), keyEquivalent: "g")
        let timeItem = NSMenuItem(title: "整点报时", action: #selector(time), keyEquivalent: "h")
        let muteItem = NSMenuItem(title: "静音/开声音", action: #selector(toggleSound), keyEquivalent: "m")
        let reloadItem = NSMenuItem(title: "重新加载", action: #selector(reloadPrototype), keyEquivalent: "r")
        let quitItem = NSMenuItem(title: "彻底退出软件", action: #selector(quit), keyEquivalent: "q")
        for item in [showItem, hideItem, curryItem, pepperItem, feedItem, duoItem, modeItem, timeItem, statsItem, accessoryItem, pomodoroItem, todoItem, dataItem, muteItem, reloadItem, quitItem] {
            item.target = self
            menu.addItem(item)
            if item === hideItem || item === pepperItem || item === timeItem || item === dataItem || item === reloadItem {
                menu.addItem(.separator())
            }
        }
        statusItem.menu = menu
    }

    @objc private func showWindow() {
        window.makeKeyAndOrderFront(nil)
        NSApp.activate(ignoringOtherApps: true)
        recoverWebRuntime(reason: "show")
    }

    @objc private func hideWindow() {
        window.orderOut(nil)
    }

    @objc private func reloadPrototype() {
        loadWebPrototype()
        showWindow()
        recoverWebRuntime(reason: "reload")
    }

    @objc private func showCurry() {
        run("window.petApp?.curry()")
    }

    @objc private func showPepper() {
        run("window.petApp?.pepper()")
    }

    @objc private func showStats() {
        run("window.petApp?.stats()")
    }

    @objc private func showAccessories() {
        run("window.petApp?.accessories()")
    }

    @objc private func showPomodoro() {
        run("window.petApp?.pomodoro()")
    }

    @objc private func showTodo() {
        run("window.petApp?.todo()")
    }

    @objc private func showData() {
        run("window.petApp?.data()")
    }

    @objc private func feed() {
        run("window.petApp?.feed()")
    }

    @objc private func toggleDuo() {
        run("window.petApp?.duo()")
    }

    @objc private func toggleMode() {
        run("window.petApp?.mode()")
    }

    @objc private func time() {
        run("window.petApp?.time()")
    }

    @objc private func toggleSound() {
        run("window.petApp?.toggleSound()")
    }

    private func run(_ js: String) {
        showWindow()
        webView.evaluateJavaScript(js, completionHandler: nil)
    }

    private func installWakeRecoveryObservers() {
        NSWorkspace.shared.notificationCenter.addObserver(
            self,
            selector: #selector(systemDidWake),
            name: NSWorkspace.didWakeNotification,
            object: nil
        )
        NotificationCenter.default.addObserver(
            self,
            selector: #selector(appDidBecomeActive),
            name: NSApplication.didBecomeActiveNotification,
            object: nil
        )
    }

    @objc private func systemDidWake() {
        recoverWebRuntime(reason: "wake")
    }

    @objc private func appDidBecomeActive() {
        recoverWebRuntime(reason: "active")
    }

    private func recoverWebRuntime(reason: String) {
        let js = """
        window.petApp?.resumeAudio?.('\(reason)');
        window.petApp?.restoreTimers?.();
        """
        webView.evaluateJavaScript(js, completionHandler: nil)
    }

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        if message.name == "petControl" {
            if let body = message.body as? [String: Any],
               let type = body["type"] as? String,
               type == "quit" {
                NSApp.terminate(nil)
            }
            return
        }

        if window.frame != overlayFrame {
            window.setFrame(overlayFrame, display: true)
        }
    }

    @objc private func quit() {
        NSApp.terminate(nil)
    }
}

let app = NSApplication.shared
let delegate = AppDelegate()
app.delegate = delegate
app.run()
