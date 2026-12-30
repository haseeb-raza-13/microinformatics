/** The certificate font covers Latin letters only. */
export const isPrintableName = (name: string) => /^[\p{Script=Latin}\p{M} .,'’()-]{2,100}$/u.test(name.trim());
