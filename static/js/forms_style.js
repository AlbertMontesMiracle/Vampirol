document.addEventListener('DOMContentLoaded', () => {
    const classesBootstrap = ['form-control', 'bg-dark', 'text-light', 'border-secondary'];
    document.querySelectorAll('input').forEach((el) => {
        el.classList.add(...classesBootstrap);
    });
});