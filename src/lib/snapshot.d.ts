/**
 * StrategiesType enumerates the supported strategy validations that can be
 * used when adding conditions to a switcher criteria.
 */
export type StrategiesType = {
  readonly NETWORK: 'NETWORK_VALIDATION';
  readonly VALUE: 'VALUE_VALIDATION';
  readonly NUMERIC: 'NUMERIC_VALIDATION';
  readonly TIME: 'TIME_VALIDATION';
  readonly DATE: 'DATE_VALIDATION';
  readonly REGEX: 'REGEX_VALIDATION';
  readonly PAYLOAD: 'PAYLOAD_VALIDATION';
};

export const StrategiesType: StrategiesType;
