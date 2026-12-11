import Foundation

struct PocketFix {
    let latitude: Double
    let longitude: Double
    let accuracy: Double
    let timestamp: Date

    func distance(to other: PocketFix) -> Double {
        let radians = Double.pi / 180
        let dLat = (other.latitude - latitude) * radians
        let dLon = (other.longitude - longitude) * radians
        let a = pow(sin(dLat / 2), 2)
            + cos(latitude * radians) * cos(other.latitude * radians) * pow(sin(dLon / 2), 2)
        return 12_742_000 * asin(sqrt(min(1, max(0, a))))
    }
}

/// A single straight-line distance trigger. Nothing is written to storage.
struct PocketDistance {
    enum Event: Equatable { case ignored, ready, progress(Int), triggered(Int) }

    let started: Date
    let target: Double
    private var start: PocketFix?
    private var latestTimestamp: Date?
    private(set) var hasTriggered = false

    init(started: Date, target: Double = 100) {
        self.started = started
        self.target = target
    }

    mutating func receive(_ fix: PocketFix, now: Date) -> Event {
        let age = now.timeIntervalSince(fix.timestamp)
        guard !hasTriggered,
              (-90...90).contains(fix.latitude), (-180...180).contains(fix.longitude),
              fix.accuracy.isFinite, fix.accuracy > 0, fix.accuracy <= 30,
              age >= -1, age <= 12, fix.timestamp >= started,
              latestTimestamp.map({ fix.timestamp > $0 }) ?? true
        else { return .ignored }
        latestTimestamp = fix.timestamp
        guard let start else {
            start = fix
            return .ready
        }
        let lowerBound = max(0, start.distance(to: fix) - start.accuracy - fix.accuracy)
        if lowerBound >= target {
            hasTriggered = true
            return .triggered(Int(lowerBound.rounded(.down)))
        }
        return .progress(Int(lowerBound.rounded(.down)))
    }
}
