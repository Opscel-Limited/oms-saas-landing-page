export type EicrCode = 'C1' | 'C2' | 'C3' | 'None';

export interface IEicrFault {
    fault: string;
    code: EicrCode;
    /** What would change the code, or why there isn't one */
    note?: string;
    /** Extra words people search for */
    also?: string;
}

/**
 * Common EICR observations in our own words, coded as in Electrical Safety First's Best Practice Guide 4
 * (issue 7.4, August 2026, homes and similar). Check a new issue of the guide before changing a code here.
 */
export const eicrFaults: IEicrFault[] = [
    { fault: 'No RCD on an indoor socket', code: 'C3', note: 'C2 if it could supply equipment used outdoors, or it is in a room with a bath or shower.', also: '30mA additional protection' },
    { fault: 'Plastic consumer unit under wooden stairs or on the only way out', code: 'C3', note: 'Anywhere else, it needs no code.', also: 'fuse box combustible non-metal fuseboard' },
    { fault: 'Missing blank in the consumer unit, live parts can be touched', code: 'C1', also: 'fuse box blanking plate' },
    { fault: 'No main bonding to incoming metal gas or water pipes', code: 'C2', also: 'earth earthing equipotential' },
    { fault: 'No RCD on lighting circuits in a home', code: 'C3', also: 'lights luminaires' },
    { fault: 'Insulation resistance under 1 MΩ between live conductors and earth', code: 'C2', also: 'IR test low reading megohm' },
    { fault: 'Ring final circuit with a broken conductor', code: 'C2', also: 'open ring discontinuous continuity' },
    { fault: 'No surge protection where BS 7671 asks for it', code: 'C3', also: 'SPD' },
    { fault: 'Type AC RCD where Type A is needed', code: 'C3', also: 'EV charger' },
    { fault: 'Circuits not labelled at the consumer unit', code: 'C3', also: 'identification fuse box chart unidentified' },
    { fault: 'Damaged socket or switch, live parts can be touched', code: 'C1', also: 'broken accessory cracked' },
    { fault: 'Live conductor with bare or damaged insulation that can be touched', code: 'C1', also: 'exposed wire cable' },
    { fault: 'Metalwork that has become live because of a fault', code: 'C1' },
    { fault: 'Reversed polarity where the supply comes in', code: 'C1', note: 'C2 if it is only on one circuit or accessory.' },
    { fault: 'No reliable earth for the installation', code: 'C2', also: 'earthing TT TN' },
    { fault: 'Gas, oil or mains water pipe used as the earth', code: 'C2', also: 'earthing' },
    { fault: 'Socket with no earth', code: 'C2', also: 'earthing cpc' },
    { fault: 'No earth on a lighting circuit with metal switches or fittings', code: 'C2', note: 'C3 if every fitting is Class II and likely to stay that way.', also: 'cpc circuit protective conductor' },
    { fault: 'Main bonding conductor smaller than 6 mm², or heat damaged', code: 'C2', note: 'At 6 mm² or more with no heat damage, being undersized needs no code.', also: 'undersized earth' },
    { fault: 'Main RCD on a TT system does not trip when tested', code: 'C2' },
    { fault: 'Zs too high for the protective device, and no RCD on the circuit', code: 'C2', note: 'Judge it by the limits in force when the circuit was installed.', also: 'earth fault loop impedance' },
    { fault: 'Loose connection with signs of overheating', code: 'C2', also: 'burnt terminal' },
    { fault: 'Charring or heat damage around equipment', code: 'C2', note: 'C1 if live parts can be touched.', also: 'burnt scorched consumer unit' },
    { fault: 'Neutral shared between two circuits', code: 'C2', also: 'borrowed neutral lighting' },
    { fault: 'Ordinary socket less than 2.5 m from the bath or shower zone', code: 'C2', note: 'Measured from the edge of Zone 1. Shaver sockets are fine.', also: 'bathroom' },
    { fault: 'Bathroom with no supplementary bonding where it is still needed', code: 'C2', also: 'earth' },
    { fault: 'No RCD on a bathroom light or shower circuit', code: 'C3', note: 'Only where the supplementary bonding is satisfactory.' },
    { fault: 'Cables on an escape route that could fall in a fire', code: 'C2', note: 'For example, plastic clips or trunking in the shared hallway of a block.', also: 'support premature collapse' },
    { fault: 'Protective device under a safety recall', code: 'C2', also: 'breaker MCB RCBO' },
    { fault: 'Buried cable with no RCD or mechanical protection', code: 'C3', note: 'Less than 50 mm deep in a wall.' },
    { fault: 'No arc fault detection in a high-rise, HMO, student block or care home', code: 'C3', note: 'In other homes, note it without a code.', also: 'AFDD' },
    { fault: 'Main bonding clamp that cannot be reached for inspection', code: 'C3', also: 'inaccessible earth' },
    { fault: 'Cable colours from an older edition of BS 7671', code: 'None', also: 'red black' },
    { fault: 'Rewireable fuses that still protect the circuit properly', code: 'None', also: 'BS 3036 fuse box wire' },
    { fault: 'No earth connection to a metal sink or bath', code: 'None', note: 'Unless the sink or bath is itself an extraneous-conductive-part.', also: 'bonding' },
    { fault: 'Sockets without switches', code: 'None' },
];
