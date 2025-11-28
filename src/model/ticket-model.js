import Observable from "../framerwork/observable.js";
import {mockTickets} from "../mock/mock-ticket.js";

export default class TicketModel extends Observable {
    #tickets = [];
    #filter = {
        status: 'all',
        priority: 'all',
        date: null
    };

    constructor() {
        super();
        this.#loadMockData();
    }

    #loadMockData() {
        this.#tickets = [...mockTickets];
    }

    get tickets() {
        return this.#applyFilters(this.#tickets);
    }

    get allTickets() {
        return this.#tickets;
    }

    #applyFilters(tickets) {
        return tickets.filter(ticket => {
            const statusMatch = this.#filter.status === 'all' || ticket.status === this.#filter.status;
            const priorityMatch = this.#filter.priority === 'all' || ticket.priority === this.#filter.priority;
            const dateMatch = !this.#filter.date || ticket.createdDate === this.#filter.date;

            return statusMatch && priorityMatch && dateMatch;
        });
    }

    addTicket(title, description, phone, priority) {
        const newTicket = {
            id: `TK-${String(this.#tickets.length + 1).padStart(3, '0')}`,
            title,
            description,
            phone,
            priority,
            status: 'open',
            createdDate: this.#getCurrentDate(), // Исправлено!
            author: 'Зуфар Файзетдинов'
        };

        this.#tickets.push(newTicket);
        this._notify();
    }

    #getCurrentDate() {
        const now = new Date();
        const day = String(now.getDate()).padStart(2, '0');
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const year = now.getFullYear();
        return `${year}-${month}-${day}`; // Формат YYYY-MM-DD
    }

    updateTicket(updatedTicket) {
        const index = this.#tickets.findIndex(ticket => ticket.id === updatedTicket.id);
        if (index !== -1) {
            this.#tickets[index] = updatedTicket;
            this._notify();
        }
    }

    removeTicket(ticketId) {
        this.#tickets = this.#tickets.filter(ticket => ticket.id !== ticketId);
        this._notify();
    }

    filterTickets(status, priority, date) {
        this.#filter = { status, priority, date };
        this._notify();
    }

    findById(ticketId) {
        return this.#tickets.find(ticket => ticket.id === ticketId);
    }
}