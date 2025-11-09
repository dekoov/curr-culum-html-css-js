export class DropdownLink extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    const wrapper = document.createElement('div');

    wrapper.classList.add('dropdown-wrapper');
    wrapper.innerHTML = `
      <style>
        --link-padding: 10px 15px;
        --link-hover-bg: #fff3e0;
      </style>
      <slot name="trigger"></slot>
      <div class="dropdown-menu hidden">
        <slot name="menu"></slot>
      </div>
    `;

    const style = document.createElement('style');
    style.textContent = `
      .dropdown-wrapper {
        position: relative;
        display: inline-block;
      }


      ::slotted([slot="trigger"]) {
        cursor: pointer;
        user-select: none;
      }

      .dropdown-menu {
        position: absolute;
        top: 100%;
        left: 0;
        background-color: white;
        border: 1px solid #ccc;
        padding: 10px;
        z-index: 1000;
        transition: opacity 0.3s ease;
      }

      .dropdown-menu.hidden {
        display: none;
      }

      ::slotted([slot="menu"]) {
        display: block;
        padding: 0.3rem 0.5rem;
        color: #333;
        text-decoration: none;
      }

      dropdown-menu [slot="menu"] a {
        display: block;
        padding: var(--link-padding, 10px 15px);
        color: #333;
        text-decoration: none;
        transition: background-color 0.2s;
      

      dropdown-menu [slot="menu"] a:hover {
        background-color: var(--link-hover-bg, #f0f0f0);
      }

      
    `;
    this.shadowRoot.append(style, wrapper);
    this.menu = this.shadowRoot.querySelector('.dropdown-menu');
  }

  connectedCallback() {
    const trigger = this.shadowRoot.querySelector('slot[name="trigger"]');
    trigger.addEventListener('click', () => this.toggleMenu());
    document.addEventListener('click', (e) => this.handleOutsideClick(e));
  }
  disconnectedCallback() {
    document.removeEventListener('click', (e) => this.handleOutsideClick(e));
  }
  toggleMenu() {
    this.menu.classList.toggle('hidden');
  }
  closeMenu() {
    this.menu.classList.add('hidden');
  }

  handleOutsideClick(event) {
    if (!this.contains(event.target)) {
      this.closeMenu();
    }
  }
}
customElements.define('dropdown-link', DropdownLink);
