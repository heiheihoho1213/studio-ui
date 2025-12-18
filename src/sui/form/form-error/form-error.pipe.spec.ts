import { FormErrorPipe } from './form-error.pipe';

describe('FormErrorPipe', () => {
  it('should return error message', () => {
    const pipe = new FormErrorPipe();
    expect(pipe.transform({key: 'unknown', value: null})).toEqual('SUI.FORM.VALIDATION_FAILED');
    expect(pipe.transform({key: 'unknown', value: 'any'})).toEqual('any');
    expect(pipe.transform({key: 'required', value: null})).toEqual('SUI.FORM.REQUIRED');
    expect(pipe.transform({key: 'custom', value: null}, {custom: 'Custom'})).toEqual('Custom');
  });
});
