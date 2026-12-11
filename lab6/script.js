document.addEventListener('DOMContentLoaded', () => {
    const loadUserBtn = document.getElementById('loadUserBtn');
    const userPhoto = document.getElementById('userPhoto');
    const userName = document.getElementById('userName');
    const userCity = document.getElementById('userCity');
    const userCountry = document.getElementById('userCountry');
    const userPostcode = document.getElementById('userPostcode');

    function setLoadingState(isLoading) {
        loadUserBtn.disabled = isLoading;
        loadUserBtn.textContent = isLoading ? 'Завантаження...' : 'Отримати дані';
    }

    function fillUserCard(user) {
        if (!user) {
            return;
        }

        const fullName = `${user.name.first} ${user.name.last}`;
        const city = user.location.city || '—';
        const country = user.location.country || '—';
        const postcode = user.location.postcode || '—';

        userPhoto.src = user.picture.large || user.picture.medium || '';
        userPhoto.alt = fullName;
        userName.textContent = fullName;
        userCity.textContent = city;
        userCountry.textContent = country;
        userPostcode.textContent = String(postcode);
    }

    function loadUserData() {
        setLoadingState(true);

        fetch('https://randomuser.me/api/')
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`Помилка HTTP: ${response.status}`);
                }
                return response.json();
            })
            .then((data) => {
                const user = data.results && data.results[0];

                if (!user) {
                    throw new Error('Дані користувача не знайдено');
                }

                fillUserCard(user);
            })
            .catch((error) => {
                userName.textContent = 'Помилка завантаження';
                userCity.textContent = 'Спробуйте ще раз';
                userCountry.textContent = error.message || 'Невідома помилка';
                userPostcode.textContent = '—';
                userPhoto.src = '';
                userPhoto.alt = 'Помилка';
            })
            .finally(() => {
                setLoadingState(false);
            });
    }

    loadUserBtn.addEventListener('click', loadUserData);
    loadUserData();
});
