
import {AbstractComponent} from "../framerwork/view/abstract-component.js";
import {RESPONSE_TEMPLATES} from "../const.js";

function createTemplateModalTemplate() {
    return `
    <div class="template-modal" style="display: none;">
      <div class="modal-content">
        <div class="modal-header">
          <h3>Выберите шаблон ответа</h3>
          <span class="close-modal">&times;</span>
        </div>
        <div class="templates-list">
          ${Object.entries(RESPONSE_TEMPLATES).map(([key, template]) => `
            <div class="template-item" data-template="${key}">
              <strong>${template.name}</strong>
              <p>${template.text}</p>
              <button class="btn-select-template" data-template="${key}">Выбрать</button>
            </div>
          `).join('')}
        </div>
      </div>
    </div>`;
}

export default class TemplateModalComponent extends AbstractComponent {
    #onTemplateApply = null;

    constructor(onTemplateApply) {
        super();
        this.#onTemplateApply = onTemplateApply;
    }

    get template() {
        return createTemplateModalTemplate();
    }

    get element() {
        if (!this._element) {
            this._element = this.createElement(this.template);
            this.#setEventListeners();
        }
        return this._element;
    }

    #setEventListeners() {
        const closeModal = this._element.querySelector('.close-modal');
        const selectButtons = this._element.querySelectorAll('.btn-select-template');

        closeModal.addEventListener('click', () => this.hide());

        selectButtons.forEach(button => {
            button.addEventListener('click', (evt) => {
                const templateKey = evt.target.dataset.template;
                this.#selectTemplate(templateKey);
            });
        });


        this._element.addEventListener('click', (evt) => {
            if (evt.target === this._element) {
                this.hide();
            }
        });
    }

    #selectTemplate(templateKey) {
        const selectedTemplate = {
            ...RESPONSE_TEMPLATES[templateKey],
            key: templateKey
        };

        if (this.#onTemplateApply) {
            this.#onTemplateApply(selectedTemplate);
        }

        this.hide();
    }

    show() {
        this._element.style.display = 'block';
    }

    hide() {
        this._element.style.display = 'none';
    }
}