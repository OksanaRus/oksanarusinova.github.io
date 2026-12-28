var s = class n extends Error {
    message;
    code;
    data;
    isTemporary;
    ref;
    status;
    skipSentry;
    constructor({
      message: i,
      code: o,
      data: a = {},
      isTemporary: t,
      ref: d,
      status: e,
      skipSentry: u,
      cause: h,
    }) {
      (super(),
        Error.captureStackTrace && Error.captureStackTrace(this, n),
        (this.message = i),
        (this.code = o),
        (this.data = a),
        (this.isTemporary = !0),
        (this.ref = d),
        (this.status = e),
        (this.skipSentry = !!u),
        (this.cause = h),
        t !== void 0 ? (this.isTemporary = t) : e && (this.isTemporary = e !== r.BadRequest));
    }
    toString() {
      return this.message;
    }
    isUnauthorized() {
      return this.status === r.Unauthorized;
    }
    isNotFound() {
      return this.status === r.NotFound;
    }
    isForbidden() {
      return this.status === r.Forbidden;
    }
    isClientError() {
      return this.status && this.status >= 400 && this.status < 500;
    }
    isServerError() {
      return this.status && this.status >= 500;
    }
  },
  r = {
    Ok: 200,
    BadRequest: 400,
    Unauthorized: 401,
    PaymentDeclined: 402,
    Forbidden: 403,
    NotFound: 404,
    Conflict: 409,
    PreconditionFailed: 412,
  };
export { s as a, r as b };
//# sourceMappingURL=https://app.framerstatic.com/chunk-SMHNX4RU.mjs.map
