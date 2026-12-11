import AVFoundation
import CoreLocation
import SwiftUI
import UIKit

@main
struct BilsemesterFicktestApp: App {
    @StateObject private var pilot = PocketPilot()

    var body: some Scene {
        WindowGroup {
            ScrollView {
                VStack(alignment: .leading, spacing: 20) {
                    Text("BILSEMESTER · SEPARAT TEST")
                        .font(.caption.bold()).foregroundStyle(.secondary)
                    Text("Ficktest").font(.largeTitle.bold())
                    Text("Lås skärmen när GPS är redo. Gå sedan ungefär 100 meter rakt fram på en säker plats. En provfråga ska läsas upp en gång.")
                    Text(pilot.status).font(.headline)
                        .accessibilityAddTraits(.updatesFrequently)
                    if pilot.isRunning {
                        ProgressView(value: Double(min(pilot.metres, 100)), total: 100)
                        Text("Minst \(pilot.metres) m från start")
                            .font(.caption).foregroundStyle(.secondary)
                        Button("Avbryt", role: .cancel) { pilot.stop() }
                            .buttonStyle(.bordered)
                    } else {
                        Button("Testa ljudet i AirPods") { pilot.preview() }
                            .buttonStyle(.bordered).disabled(pilot.isSpeaking)
                        Button("Starta 100 m-testet") { pilot.start() }
                            .buttonStyle(.borderedProminent).disabled(pilot.isSpeaking)
                    }
                    Text("Testet sparar inte din plats och använder inte mikrofonen. Börja utan podd. Avsluta inte appen från appväxlaren under testet.")
                        .font(.footnote).foregroundStyle(.secondary)
                }.frame(maxWidth: 520, alignment: .leading).padding(24)
            }.background(Color(uiColor: .systemGroupedBackground))
        }
    }
}

final class PocketPilot: NSObject, ObservableObject, CLLocationManagerDelegate, AVSpeechSynthesizerDelegate {
    @Published private(set) var status = "Anslut AirPods och prova ljudet först."
    @Published private(set) var isRunning = false
    @Published private(set) var isSpeaking = false
    @Published private(set) var metres = 0

    private let location = CLLocationManager()
    private let speech = AVSpeechSynthesizer()
    private var distance: PocketDistance?
    private var trackingStarted = false
    private var watchdog: Timer?
    private var spoken: AVSpeechUtterance?
    private var backgroundAtQuestion = false
    private var routeAtQuestion = ""
    private let question = "Det här är en provfråga från Bilsemester. Vilken idrott spelar man med en disc och en korg?"

    override init() {
        super.init()
        location.delegate = self
        location.activityType = .fitness
        location.desiredAccuracy = kCLLocationAccuracyBest
        location.distanceFilter = 5
        location.pausesLocationUpdatesAutomatically = false
        speech.delegate = self
        speech.usesApplicationAudioSession = true
    }

    func preview() {
        guard !isRunning, !isSpeaking else { return }
        status = "Spelar en provfråga."
        play(question)
    }

    func start() {
        guard !isRunning, !isSpeaking, UIApplication.shared.applicationState == .active else { return }
        isRunning = true
        metres = 0
        backgroundAtQuestion = false
        routeAtQuestion = ""
        status = "Väntar på platsbehörighet."
        switch location.authorizationStatus {
        case .notDetermined:
            location.requestWhenInUseAuthorization()
        case .authorizedWhenInUse, .authorizedAlways:
            beginTracking()
        case .denied, .restricted:
            finish("Platsåtkomst saknas. Öppna Inställningar och ge appen platsåtkomst medan den används.")
        @unknown default:
            finish("Platsbehörigheten kunde inte kontrolleras.")
        }
    }

    func stop() { finish("Testet avbröts. GPS är stoppad.") }

    func locationManagerDidChangeAuthorization(_ manager: CLLocationManager) {
        guard isRunning else { return }
        switch manager.authorizationStatus {
        case .authorizedWhenInUse, .authorizedAlways: beginTracking()
        case .denied, .restricted:
            finish("Platsåtkomst saknas. Kontrollera Ficktest under Inställningar.")
        default: break
        }
    }

    private func beginTracking() {
        guard !trackingStarted else { return }
        guard location.accuracyAuthorization == .fullAccuracy else {
            finish("Slå på Exakt plats för Ficktest under Inställningar och försök igen.")
            return
        }
        let started = Date()
        distance = PocketDistance(started: started)
        trackingStarted = true
        location.allowsBackgroundLocationUpdates = true
        location.showsBackgroundLocationIndicator = true
        status = "Väntar på en färsk GPS-position. Lås inte mobilen ännu."
        watchdog?.invalidate()
        watchdog = Timer.scheduledTimer(withTimeInterval: 900, repeats: false) { [weak self] _ in
            self?.finish("Testet avslutades efter 15 minuter. GPS är stoppad.")
        }
        location.startUpdatingLocation()
    }

    func locationManager(_ manager: CLLocationManager, didUpdateLocations locations: [CLLocation]) {
        guard isRunning, trackingStarted, var tracker = distance, !tracker.hasTriggered else { return }
        let now = Date()
        if now.timeIntervalSince(tracker.started) >= 900 {
            finish("Testet avslutades efter 15 minuter. GPS är stoppad.")
            return
        }
        for item in locations {
            let fix = PocketFix(latitude: item.coordinate.latitude, longitude: item.coordinate.longitude,
                                accuracy: item.horizontalAccuracy, timestamp: item.timestamp)
            let event = tracker.receive(fix, now: now)
            distance = tracker
            switch event {
            case .ignored:
                continue
            case .ready:
                status = "GPS är redo. Lås iPhonen nu och gå rakt fram."
            case .progress(let metres):
                self.metres = metres
            case .triggered(let metres):
                self.metres = metres
                backgroundAtQuestion = UIApplication.shared.applicationState == .background
                status = "Spelar frågan."
                // Keep the location session alive until the speech delegate has completed.
                play(question)
                return
            }
        }
    }

    func locationManager(_ manager: CLLocationManager, didFailWithError error: Error) {
        guard isRunning, !isSpeaking else { return }
        if (error as? CLError)?.code == .locationUnknown { return }
        finish("GPS gick inte att använda. Kontrollera platsåtkomsten och försök igen.")
    }

    private func play(_ text: String) {
        let session = AVAudioSession.sharedInstance()
        do {
            try session.setCategory(.playback, mode: .default, options: [.mixWithOthers])
            try session.setActive(true)
        } catch {
            finish("Ljudet kunde inte starta. Kontrollera AirPods och försök igen.")
            return
        }
        if isRunning {
            routeAtQuestion = session.currentRoute.outputs.map(\.portName).joined(separator: ", ")
        }
        let utterance = AVSpeechUtterance(string: text)
        utterance.voice = AVSpeechSynthesisVoice(language: "sv-SE")
        utterance.rate = AVSpeechUtteranceDefaultSpeechRate * 0.94
        spoken = utterance
        isSpeaking = true
        speech.speak(utterance)
    }

    func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didFinish utterance: AVSpeechUtterance) {
        DispatchQueue.main.async { [weak self] in
            guard let self, self.spoken === utterance else { return }
            if self.isRunning {
                let mode = self.backgroundAtQuestion ? "bakgrunden" : "förgrunden"
                let out = self.routeAtQuestion.isEmpty ? "" : " Ljudutgång: \(self.routeAtQuestion)."
                self.finish("Frågan lästes upp när appen var i \(mode).\(out) GPS är stoppad.")
            } else {
                self.finish("Ljudprovet är klart. Starta GPS-testet när du är redo.")
            }
        }
    }

    func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didCancel utterance: AVSpeechUtterance) {
        DispatchQueue.main.async { [weak self] in
            guard let self, self.spoken === utterance else { return }
            self.finish("Uppläsningen avbröts. Prova igen.")
        }
    }

    private func finish(_ message: String) {
        watchdog?.invalidate()
        watchdog = nil
        if trackingStarted {
            location.stopUpdatingLocation()
            location.allowsBackgroundLocationUpdates = false
            trackingStarted = false
        }
        distance = nil
        spoken = nil
        if speech.isSpeaking { speech.stopSpeaking(at: .immediate) }
        if isSpeaking { try? AVAudioSession.sharedInstance().setActive(false, options: [.notifyOthersOnDeactivation]) }
        isSpeaking = false
        isRunning = false
        status = message
    }
}
