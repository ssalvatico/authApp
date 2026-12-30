import Swal from 'sweetalert2';

export const AlertPopup = Swal.mixin({
    theme: 'dark',
    confirmButtonColor: '#123524',
    customClass: {
        popup: 'auth-alert',
        confirmButton: 'auth-alert-btn',
    },
});