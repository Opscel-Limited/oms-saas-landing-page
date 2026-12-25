/**
 * False alarm rate and what to do about it, from BS 5839-1:2025 clause 31 and
 * Annex F (checked against the standard 2026-12-25). Our own wording: don't
 * paste text from the standard here.
 */
export interface IFalseAlarmInput {
    /** Automatic detectors only. 0 means a manual system (Category M). */
    detectors: number;
    /** False alarms from automatic detectors, last 12 months. */
    fromDetectors: number;
    /** False alarms from call points, last 12 months. They don't count towards the rate. */
    fromCallPoints: number;
    /** More than 10 since the last service visit. */
    overTenSinceVisit: boolean;
    /** More than one from the same device since the last visit. */
    repeatSinceVisit: boolean;
    /** More than two from the same device in 12 months. */
    repeatInYear: boolean;
    /** The same cause keeps coming back. */
    knownCause: boolean;
    /** More than two unwanted signals to the fire service in 12 months. */
    fireService: boolean;
}

export type FalseAlarmAction = 'none' | 'review' | 'preliminary' | 'in-depth';

export interface IFalseAlarmResult {
    /** Null when there are no automatic detectors to divide by. */
    rate: number | null;
    action: FalseAlarmAction;
    reasons: string[];
}

export function falseAlarmResult(i: IFalseAlarmInput): IFalseAlarmResult {
    const total = i.fromDetectors + i.fromCallPoints;
    const rate = i.detectors > 0 ? (100 * i.fromDetectors) / i.detectors : null;
    const large = i.detectors > 40;

    const inDepth = [
        large && rate !== null && rate > 5 && 'The rate is over 5, on a system with more than 40 automatic detectors.',
        large && i.repeatInYear && 'One device has caused more than two false alarms in 12 months.',
        !large && total > 2 && 'There were more than two false alarms in 12 months, on a system with 40 automatic detectors or fewer.',
    ].filter((r): r is string => !!r);
    if (inDepth.length) return { rate, action: 'in-depth', reasons: inDepth };

    const preliminary = [
        rate !== null && rate > 4 && 'The rate is over 4.',
        i.overTenSinceVisit && 'There were more than ten false alarms since the last service visit.',
        (i.repeatSinceVisit || i.repeatInYear) && 'The same device has caused more than one false alarm.',
        i.knownCause && 'The same cause keeps coming back.',
        i.fireService && 'The fire service was sent more than two unwanted signals in 12 months.',
    ].filter((r): r is string => !!r);
    if (preliminary.length) return { rate, action: 'preliminary', reasons: preliminary };

    return total > 0
        ? { rate, action: 'review', reasons: ['Every false alarm should be reviewed at the service visit, even when the rate is low.'] }
        : { rate, action: 'none', reasons: ['No false alarms in the last 12 months.'] };
}
