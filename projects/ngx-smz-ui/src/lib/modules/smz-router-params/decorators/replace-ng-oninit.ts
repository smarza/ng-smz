/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
export const NG_ON_INIT = 'ngOnInit';

export function replaceNgOnInit(proto, fn) {
  const target = proto.constructor;
  const onInitName = NG_ON_INIT;


  const origNgOnInit = proto[onInitName];
  if (!origNgOnInit) {
    throw new Error('ngOnInit() should exist on the component, otherwise the decorator will not work with the AOT compiler!!');
  }

  proto[onInitName] = function () {
    fn.call(this);
    origNgOnInit.call(this);
  };
}
