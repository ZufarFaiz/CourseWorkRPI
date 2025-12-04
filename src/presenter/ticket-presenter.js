import TicketItemComponent from "../view/ticket-item-component.js";
import FilterComponent from "../view/filter-component.js";
import EditTicketModalComponent from "../view/edit-ticket-modal-component.js";
import {render, RenderPosition} from "../framerwork/render.js";

export default class TicketPresenter {
    #ticketModel = null;
    #ticketListComponent = null;
    #contentContainer = null;
    #sidebarContainer = null;
    #ticketComponents = new Map();
    #currentModal = null;

    constructor(ticketModel, ticketListComponent, contentContainer) {
        this.#ticketModel = ticketModel;
        this.#ticketListComponent = ticketListComponent;
        this.#contentContainer = contentContainer;
        this.#ticketModel.addObserver(this.#handleModelChange.bind(this));
    }

    #renderTicketList() {
        render(this.#ticketListComponent, this.#contentContainer);
        const containerElement = this.#ticketListComponent.containerElement;
        this.#initTicketItems(containerElement);
    }

    #renderFilter() {
        const filterComponent = new FilterComponent(this.#handleFilterChange.bind(this));
        render(filterComponent, this.#sidebarContainer);
    }

    #handleFilterChange(status, priority, date) {
        this.#ticketModel.filterTickets(status, priority, date);
    }

    #initTicketItems(containerElement) {
        this.#ticketComponents.clear();

        const tickets = this.#ticketModel.tickets;

        if (tickets.length === 0) {
            containerElement.innerHTML = '<p class="no-tickets">Заявки не найдены</p>';
            return;
        }

        for (let i = 0; i < tickets.length; i++) {
            const ticket = tickets[i];
            const ticketComponent = new TicketItemComponent(
                ticket,
                this.deleteTicket.bind(this),
                this.editTicket.bind(this)
            );

            this.#ticketComponents.set(ticket.id, ticketComponent);
            render(ticketComponent, containerElement, RenderPosition.BEFOREEND);
        }
    }

    async createTicket(title, description, phone, priority) {
        if (!title || !description || !phone) {
            alert('Пожалуйста, заполните все обязательные поля');
            return;
        }

        await this.#ticketModel.addTicket(title, description, phone, priority);
    }

    async deleteTicket(ticketId) {
        if (confirm('Вы уверены, что хотите удалить эту заявку?')) {
            try {
                await this.#ticketModel.removeTicket(ticketId);
            } catch (err) {
                alert('Ошибка при удалении заявки');
                console.error(err);
            }
        }
    }

    editTicket(ticketId) {
        const ticket = this.#ticketModel.findById(ticketId);

        if (!ticket) {
            console.error('Ticket not found for editing:', ticketId);
            return;
        }

        this.#closeModal();

        this.#currentModal = new EditTicketModalComponent(
            ticket,
            this.#handleSaveStatus.bind(this),
            this.#handleCancelEdit.bind(this)
        );

        render(this.#currentModal, document.body);
    }

    async #handleSaveStatus(updatedTicket) {
        try {
            await this.#ticketModel.updateTicket(updatedTicket);
            this.#closeModal();
        } catch (err) {
            alert('Ошибка при сохранении изменений');
            console.error(err);
        }
    }

    #handleCancelEdit() {
        this.#closeModal();
    }

    #closeModal() {
        if (this.#currentModal) {
            this.#currentModal.removeElement();
            this.#currentModal = null;
        }
    }

    #updateTicketList() {
        const containerElement = this.#ticketListComponent.containerElement;
        containerElement.innerHTML = '';
        this.#initTicketItems(containerElement);
    }

    #handleModelChange() {
        this.#updateTicketList();
    }

    init(sidebarContainer) {
        this.#sidebarContainer = sidebarContainer;
        this.#renderFilter();
        this.#renderTicketList();
        this.#ticketModel.init();
    }
}