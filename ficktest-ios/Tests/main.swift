import Foundation
let now = Date(timeIntervalSince1970: 1_700_000_000)
func fix(_ metres: Double, _ t: Int, accuracy: Double = 5) -> PocketFix {
    PocketFix(latitude: metres / 111_194.93, longitude: 0, accuracy: accuracy, timestamp: now.addingTimeInterval(Double(t)))
}
var distance = PocketDistance(started: now)
func step(_ m: Double, _ t: Int, accuracy: Double = 5, age: Double = 0) -> PocketDistance.Event {
    distance.receive(fix(m,t,accuracy: accuracy), now: now.addingTimeInterval(Double(t) + age))
}
precondition(step(0,-1) == .ignored)
precondition(step(0,0,accuracy: 150) == .ignored)
precondition(step(0,0) == .ready)
precondition(step(200,0) == .ignored, "duplicate fix")
precondition(step(200,1,age: 30) == .ignored, "stale fix")
if case .progress = step(102,2) {} else { fatalError("must not trigger inside GPS error margin") }
if case .triggered = step(120,3) {} else { fatalError("must trigger beyond 100 m") }
precondition(step(400,4) == .ignored, "one prompt only")
print("PASS: stale and duplicate GPS fixes, accuracy margin, and a single prompt.")
