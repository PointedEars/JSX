declare namespace jsx {
  function tryThis(
    statements?: (() => unknown) | string,
    errorHandler?: ((error: unknown) => unknown) | string,
    finalizer?: (() => unknown) | string
  ): unknown;

  const global: object;
  const MSG_INFO: string;
  const MSG_WARN: string;
  const MSG_ERROR: string;
  const MSG_DEBUG: string;

  interface RuntimeOptions {
    augmentBuiltins: boolean;
    augmentPrototypes: boolean;
    augmentObjectPrototype: boolean;
    replaceBuiltins: boolean;
    emulate: boolean;
  }

  const options: RuntimeOptions;

  namespace object {
    const version: string;
    const copyright: string;
    const author: string;
    const email: string;
    const path: string;

    const ADD_OVERWRITE: number;
    const COPY_ENUM: number;
    const COPY_ENUM_DEEP: number;
    const COPY_INHERIT: number;

    function isMethod(value: unknown, ...propertyPath: (string | string[])[]): boolean;
    const areMethods: typeof isMethod;
    const isHostMethod: typeof isMethod;
    const areHostMethods: typeof isMethod;
    const isNativeMethod: typeof isMethod;
    const areNativeMethods: typeof isMethod;
    function callIfMethod(
      path: unknown[],
      args: unknown[],
      tester?: (...args: any[]) => boolean
    ): { returnValue: unknown } | null;
    /** @deprecated Use isMethod instead. */
    function isMethodType(type: string): boolean;

    function _hasOwnProperty(obj: object, property: string): boolean;
    function isObject(value: unknown): value is object;
    function isString(value: unknown): value is string | String;
    function getKeys(obj: object): string[];
    function inheritFrom<T extends object = object>(prototype?: T | null): T;
    function getClass(value: unknown): string;
    function isArray(value: unknown): value is unknown[];
    function isNativeObject(value: unknown): boolean;
    function isHostObject(value: unknown): boolean;
    function clone<T = Record<string, unknown>>(source?: T, level?: number): T;
    function flip(
      obj: object,
      accumulate?: boolean,
      flipper?: (this: object, key: string) => boolean
    ): object;
    /** @deprecated Use extend instead. */
    function setProperties<T extends object, U extends object>(
      target: T,
      source: U,
      flags?: number
    ): T & U;
    function extend<T extends object, U extends object>(
      target: T,
      source: U,
      flags?: number
    ): T & U;
    function defineProperty<T extends object>(
      target: T,
      property: string,
      descriptor: PropertyDescriptor,
      context?: string
    ): T;
    function defineProperties<T extends object>(
      target: T,
      descriptors: Record<string, PropertyDescriptor>,
      context?: string
    ): T;
    function _propertyIsEnumerable(obj: object, property: string): boolean;
    function hasPropertyValue(
      obj: object,
      value: unknown,
      options?: {
        exclude?: string[];
        recursive?: boolean;
        strict?: boolean;
      }
    ): boolean;
    function findNewProperty(obj?: object, maxLength?: number): string;
    function getDataObject<T extends object = Record<string, unknown>>(
      source?: T,
      flags?: number
    ): T;
    function getFeature<T = unknown>(
      obj: unknown,
      ...path: (string | string[])[]
    ): T | undefined;
    function isInstanceOf(value: unknown, constructor: Function): boolean;
    function getFunctionName(
      value: Function | string | null | undefined,
      noStackTrace?: boolean
    ): string;
    function getDoc(value: Function | string): string;
    function getProperty<T extends object, K extends keyof T>(
      obj: T,
      property: K
    ): T[K];
    function getProperty<T extends object, K extends keyof T, D>(
      obj: T,
      property: K,
      defaultValue: D
    ): T[K] | D;
    function getProperty<T = unknown>(
      obj: object,
      property: string,
      defaultValue?: T
    ): T;

    class ObjectError extends jsx.Error {
      constructor(message?: string);
    }

    class PropertyError extends ObjectError {
      constructor(property?: string);
    }
  }

  namespace array {
    const version: string;
    function destructure<T extends object = Record<string, unknown>>(
      values: ArrayLike<unknown>,
      properties: Array<string | null | undefined>,
      target?: T
    ): T;
    function isIndex(index: unknown): boolean;
    function map<T, U, ThisArg = unknown>(
      array: ArrayLike<T>,
      callback: (this: ThisArg, value: T, index: number, array: ArrayLike<T>) => U,
      thisArg?: ThisArg
    ): U[];
    function from<T>(iterable: ArrayLike<T>): T[];
    function from<T, U>(
      iterable: ArrayLike<T>,
      builder: (this: unknown, value: T, index: number, iterable: ArrayLike<T>) => U,
      thisArg?: unknown
    ): U[];
    function from<T>(
      iterable: ArrayLike<T>,
      builder: null,
      thisArg?: ArrayLike<T>
    ): T[];
    function getRealIndex(
      array: ArrayLike<unknown>,
      index: number,
      shouldThrow?: boolean
    ): number;
    function get<T>(array: ArrayLike<T>, index: number): T;
    function set<T>(array: T[], index: number, value: T): T;
  }

  class Error extends globalThis.Error {
    constructor(message?: string);
    getMessage(): string;
    getStackTrace(): string;
    printStackTrace(): void;
  }

  class InvalidArgumentError extends Error {
    constructor(reason?: string, got?: unknown, expected?: string);
  }

  function dmsg(message: string, type?: string, noStackTrace?: boolean): boolean;
  function info(message: string): boolean;
  function warn(message: string, noStackTrace?: boolean): boolean;
  function error(message: string): boolean;
  function clearErrorHandler(): boolean;
  function setErrorHandler(handler: ((...args: any[]) => unknown) | null): boolean;
  function throwThis(
    errorType?: string | Function | Error | null,
    message?: string | unknown[],
    context?: Function | string
  ): never;
  function rethrowThis(exception: unknown): never;
  function getStackTrace(): string;
  function debugValue(value: unknown): string;
  function absPath(relativePath: string, basePath?: string): string;

  function _import(
    obj: object,
    properties?: string | string[] | null,
    objAlias?: string,
    propertyAliases?: string | string[]
  ): boolean;
  function importFrom(
    uri: string,
    obj?: object,
    properties?: string | string[],
    objAlias?: string,
    propertyAliases?: string | string[]
  ): boolean;
  function importOnce(
    uri: string,
    obj?: object,
    properties?: string | string[],
    objAlias?: string,
    propertyAliases?: string | string[]
  ): boolean;
  namespace importOnce {
    const imports: Record<string, boolean>;
  }

  interface Module {
    id: string;
    dependencies?: string[];
    dependents?: Record<string, boolean>;
    loaded?: boolean;
    executed?: boolean;
    uri?: string;
    code?: () => unknown;
    execute(): void;
    resolve(): void;
  }

  interface ModuleRegistry {
    basePath: string;
    add(id: string, properties?: Partial<Module>): Module;
    remove(id: string): boolean;
    get(id: string): Module | null;
    has(id: string): boolean;
  }

  const modules: ModuleRegistry;
  function require(
    dependencies: string | string[],
    dependent?: string | (() => unknown)
  ): string[];
  function define(
    id: string,
    dependencies: string[],
    code: () => unknown
  ): void | string[];

  namespace regexp {
  }

  namespace regexp {
    interface GroupNames {
      [index: number]: string;
      length: number;
    }

    interface ExtendedRegExp extends RegExp {
      pattern: string;
      _patternGroups: string[];
      groups: GroupNames;
      names: Record<string, number>;
      _flags: {
        global: boolean;
        ignoreCase: boolean;
        multiline: boolean;
        sticky: boolean;
        extended: boolean;
        _dotAll: boolean;
        unicodeMode: boolean;
      };
      _dotAll: boolean;
      extended: boolean;
      unicodeMode: boolean;
      exec(string: string): ExtendedRegExpExecArray | null;
    }

    interface ExtendedRegExpExecArray extends RegExpExecArray {
      groups?: Record<string, string>;
    }

    interface ExtendedRegExpConstructor {
      (expression?: string | RegExp, flags?: string): ExtendedRegExp;
      new (expression?: string | RegExp, flags?: string): ExtendedRegExp;
      ucdScriptPath: string;
      ucdTextPath: string;
      propertyClasses?: Record<string, string>;
      isInstance(value: unknown): boolean;
      exec(input: string, regexp: ExtendedRegExp): ExtendedRegExpExecArray | null;
      definePropertyClasses(
        this: ExtendedRegExpConstructor,
        classes: Record<string, string>
      ): ExtendedRegExpConstructor;
      deletePropertyClass(
        this: ExtendedRegExpConstructor,
        property: string
      ): boolean;
    }

    interface ExtendedMatchArray extends RegExpMatchArray {
      groups?: Record<string, string>;
    }

    type ReplacementCallback = (
      this: StringInstance,
      match: string,
      ...args: any[]
    ) => string;

    interface StringInstance extends String {
      value: string;
      groups?: Record<string, string>;
      match(expression: string | RegExp): ExtendedMatchArray | null;
      replace(
        expression: string | RegExp,
        replacement: string | ReplacementCallback,
        evaluate?: boolean
      ): string;
    }

    interface StringConstructor {
      (value: unknown): StringInstance;
      new (value: unknown): StringInstance;
    }

    const RegExp: ExtendedRegExpConstructor;
    const String: StringConstructor;

    class UCDLoadError extends Error {
      constructor(ucdScript: string, httpScript: string);
    }

    class UndefinedPropertyClassError extends Error {
      constructor(message?: string);
    }

    class InvalidPropertyClassError extends Error {
      constructor(message?: string);
    }

    const version: string;
    const copyright: string;
    const author: string;
    const email: string;
    const path: string;
    const SINGLE_QUOTED_STRING: RegExp;
    const DOUBLE_QUOTED_STRING: RegExp;

    function concat(...expressions: (string | RegExp)[]): RegExp;
    function intersect(pattern2: RegExp, pattern1?: RegExp): RegExp | null;
    function escape(value: string): string;
    function toString2(regexp: RegExp): string;
  }
}

/** @deprecated Use jsx.regexp.toString2 instead. */
declare var regexp2str: typeof jsx.regexp.toString2;
/** @deprecated Use jsx.regexp.concat instead. */
declare var regexp_concat: typeof jsx.regexp.concat;
/** @deprecated Use jsx.regexp.intersect instead. */
declare var regexp_intersect: typeof jsx.regexp.intersect;
/** @deprecated Use jsx.regexp.escape instead. */
declare var strRegExpEscape: typeof jsx.regexp.escape;

interface RegExp {
  concat(...expressions: (string | RegExp)[]): RegExp;
  intersect(pattern2: RegExp, pattern1?: RegExp): RegExp | null;
  toString2(): string;
}

interface String {
  regExpEscape(): string;
}

interface Array<T> {
  get(index: number): T;
  set(index: number, value: T): T;
}

interface ObjectConstructor {
  values<T>(obj: { [key: string]: T }): T[];
  assign<T extends object, U extends object>(target: T, source: U): T & U;
  assign<T extends object>(target: T, ...sources: object[]): T;
  forKeys<T extends object>(
    obj: T,
    callback: (this: T, value: unknown, key: string, source: T) => void,
    thisValue?: unknown
  ): void;
  extend<T extends object>(target: T, ...sources: object[]): T;
  merge<T extends object>(target: T, ...sources: object[]): T;
}

interface Function {
  extend(
    this: Function,
    superConstructor: Function | string | null,
    prototypeProperties?: object
  ): this;
}

interface DateConstructor {
  construct(args: ArrayLike<unknown>): Date;
}
