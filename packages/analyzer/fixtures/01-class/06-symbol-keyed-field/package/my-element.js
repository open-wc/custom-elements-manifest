const state = Symbol('state');

export class MyElement extends HTMLElement {
  constructor() {
    super();
    this[state] = 123;
    this.count = 1;
  }
}

customElements.define('my-element', MyElement);
