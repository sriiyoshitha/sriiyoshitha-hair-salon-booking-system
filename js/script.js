
        // Hair Salon App with ML Techniques

        const STORAGE_KEY = 'hairSalonAppointments';
        
        // Service emojis for visual representation
        const serviceEmojis = {
            'Hair Cutting': '✂️',
            'Hair Coloring': '🎨',
            'Hair Styling': '💇',
            'Hair Treatment': '🧴',
            'Beard Grooming': '🧔',
            'Hair Extension': '✨'
        };

        const services = [
            { name: 'Hair Cutting', price: 30, time: '30 mins', tags: ['all', 'maintenance', 'quick'] },
            { name: 'Hair Coloring', price: 80, time: '90 mins', tags: ['damaged', 'oily', 'transformation'] },
            { name: 'Hair Styling', price: 50, time: '45 mins', tags: ['all', 'special-occasion'] },
            { name: 'Hair Treatment', price: 60, time: '60 mins', tags: ['dry', 'damaged', 'repair'] },
            { name: 'Hair Extension', price: 150, time: '120 mins', tags: ['all', 'transformation'] },
            { name: 'Scalp Treatment', price: 45, time: '45 mins', tags: ['hair', 'treatment', 'repair'] },
            { name: 'Hair Spa', price: 70, time: '60 mins', tags: ['relaxation', 'treatment'] },
            { name: 'Hair Keratin', price: 85, time: '90 mins', tags: ['smoothing', 'shine'] }
        ];

        // ML: Hair Recommendation System
        const hairRecommendationMatrix = {
            dry: {
                straight: ['Hair Treatment', 'Hair Coloring'],
                wavy: ['Hair Treatment', 'Hair Styling'],
                curly: ['Hair Treatment', 'Hair Coloring'],
                coily: ['Hair Treatment', 'Hair Extension']
            },
            oily: {
                straight: ['Hair Cutting', 'Hair Coloring'],
                wavy: ['Hair Cutting', 'Hair Styling'],
                curly: ['Hair Cutting', 'Hair Treatment'],
                coily: ['Hair Cutting', 'Hair Treatment']
            },
            normal: {
                straight: ['Hair Styling', 'Hair Extension'],
                wavy: ['Hair Styling', 'Hair Coloring'],
                curly: ['Hair Styling', 'Hair Treatment'],
                coily: ['Hair Extension', 'Hair Coloring']
            },
            damaged: {
                straight: ['Hair Treatment', 'Hair Coloring'],
                wavy: ['Hair Treatment', 'Hair Styling'],
                curly: ['Hair Treatment', 'Hair Coloring'],
                coily: ['Hair Treatment', 'Hair Extension']
            }
        };

        // Initialize the app
        function init() {
            displayServices();
            displayAppointments();
            setMinDate();
            addEventListeners();
            updateAnalytics();
        }

        // ML TECHNIQUE 1: Content-Based Recommendation
        function updateHairRecommendations() {
            const hairType = document.getElementById('hairType').value;
            const hairCondition = document.getElementById('hairCondition').value;

            if (!hairType || !hairCondition) return;

            const recommendations = hairRecommendationMatrix[hairCondition][hairType];
            const recommendationBox = document.getElementById('aiRecommendation');
            const recommendationText = document.getElementById('recommendationText');

            if (recommendations) {
                recommendationText.innerHTML = `Based on your ${hairCondition} ${hairType} hair, we recommend: <strong>${recommendations.join(' + ')}</strong>`;
                recommendationBox.style.display = 'block';
            }
        }

        // ML TECHNIQUE 2: Collaborative Filtering - Find Similar Users
        function getServiceRecommendations() {
            const appointments = getAppointments();
            if (appointments.length === 0) return null;

            // Frequency analysis
            const serviceCounts = {};
            appointments.forEach(apt => {
                serviceCounts[apt.service] = (serviceCounts[apt.service] || 0) + 1;
            });

            // Find most booked (collaborative filtering)
            const sorted = Object.entries(serviceCounts).sort((a, b) => b[1] - a[1]);
            return sorted[0] ? sorted[0][0] : null;
        }

        // ML TECHNIQUE 3: Time Series Analysis - Best Booking Times
        function analyzeBestBookingTimes() {
            const appointments = getAppointments();
            if (appointments.length === 0) return null;

            const timeCounts = {};
            appointments.forEach(apt => {
                timeCounts[apt.time] = (timeCounts[apt.time] || 0) + 1;
            });

            // Find less busy times (inverse analysis)
            const allTimes = ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM'];
            const lessUsedTime = allTimes.find(t => !timeCounts[t]) || allTimes[Math.floor(Math.random() * allTimes.length)];
            
            return lessUsedTime;
        }

        // ML TECHNIQUE 4: Sentiment Analysis on Notes
        function analyzeSentiment(text) {
            if (!text) return 'neutral';
            
            const positive = ['good', 'great', 'excellent', 'love', 'amazing', 'perfect', 'happy', 'wonderful'];
            const negative = ['bad', 'poor', 'awful', 'hate', 'terrible', 'worst', 'disappointed', 'sad'];
            
            const lowerText = text.toLowerCase();
            const posCount = positive.filter(w => lowerText.includes(w)).length;
            const negCount = negative.filter(w => lowerText.includes(w)).length;
            
            if (posCount > negCount) return 'positive';
            if (negCount > posCount) return 'negative';
            return 'neutral';
        }

        // ML TECHNIQUE 5: Loyalty Score Calculation
        function calculateLoyaltyScore() {
            const appointments = getAppointments();
            if (appointments.length === 0) return 0;

            let score = 0;

            // More bookings = higher loyalty
            score += appointments.length * 10;

            // Regular customers get bonus
            if (appointments.length >= 5) score += 50;
            if (appointments.length >= 10) score += 100;

            // Recent bookings = higher engagement
            const now = new Date();
            const recentBookings = appointments.filter(apt => {
                const aptDate = new Date(apt.date);
                return (now - aptDate) / (1000 * 60 * 60 * 24) < 30;
            });
            score += recentBookings.length * 15;

            return score;
        }

        // ML TECHNIQUE 6: Total Revenue Calculation
        function calculateTotalSpent() {
            const appointments = getAppointments();
            return appointments.reduce((total, apt) => {
                const service = services.find(s => s.name === apt.service);
                return total + (service ? service.price : 0);
            }, 0);
        }

        // Update Analytics Dashboard
        function updateAnalytics() {
            const bestTime = analyzeBestBookingTimes();
            const favoriteService = getServiceRecommendations();
            const totalSpent = calculateTotalSpent();
            const loyaltyScore = calculateLoyaltyScore();

            document.getElementById('bestTime').textContent = bestTime || 'Need more data...';
            document.getElementById('favoriteService').textContent = favoriteService || 'No bookings yet';
            document.getElementById('totalSpent').textContent = '$' + totalSpent;

            // Loyalty tier system
            let tier = 'Bronze';
            if (loyaltyScore >= 50) tier = 'Silver';
            if (loyaltyScore >= 150) tier = 'Gold';
            if (loyaltyScore >= 300) tier = 'Platinum';

            document.getElementById('loyaltyStatus').textContent = `${tier} (Score: ${loyaltyScore})`;
        }

        // Display services
        function displayServices() {
            const servicesList = document.getElementById('servicesList');
            servicesList.innerHTML = services.map(service => `
                <div class="service-item">
                    <div class="service-name">${service.name}</div>
                    <div class="service-price">$${service.price}</div>
                    <div class="service-time">⏱️ Duration: ${service.time}</div>
                </div>
            `).join('');
        }

        // Set minimum date to today
        function setMinDate() {
            const today = new Date().toISOString().split('T')[0];
            document.getElementById('date').setAttribute('min', today);
        }

        // Show alert message
        function showAlert(message, type) {
            clearAlert();
            const alertBox = document.getElementById('alertBox');
            const alertDiv = document.createElement('div');
            alertDiv.className = `alert alert-${type}`;
            alertDiv.textContent = message;
            alertBox.appendChild(alertDiv);
            setTimeout(clearAlert, 4000);
        }

        function clearAlert() {
            document.getElementById('alertBox').innerHTML = '';
        }

        // Add event listeners
        function addEventListeners() {
            document.getElementById('bookingForm').addEventListener('submit', handleBooking);
        }

        // Handle booking form submission
        function handleBooking(e) {
            e.preventDefault();

            const appointment = {
                id: Date.now(),
                name: document.getElementById('name').value,
                phone: document.getElementById('phone').value,
                email: document.getElementById('email').value,
                service: document.getElementById('service').value,
                date: document.getElementById('date').value,
                time: document.getElementById('time').value,
                notes: document.getElementById('notes').value,
                bookingDate: new Date().toLocaleString()
            };

            // Validate appointment
            if (!isValidAppointment(appointment)) {
                showAlert('Please fill in all required fields correctly', 'error');
                return;
            }

            // Save to local storage
            saveAppointment(appointment);
            showAlert('✅ Appointment booked successfully!', 'success');
            
            // Reset form
            document.getElementById('bookingForm').reset();
            
            // Update display
            displayAppointments();
            updateAnalytics();
        }

        // Validate appointment
        function isValidAppointment(appointment) {
            return appointment.name && 
                   appointment.phone && 
                   appointment.email && 
                   appointment.service && 
                   appointment.date && 
                   appointment.time;
        }

        // Save appointment to local storage
        function saveAppointment(appointment) {
            const appointments = getAppointments();
            appointments.push(appointment);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
        }

        // Get all appointments from local storage
        function getAppointments() {
            const data = localStorage.getItem(STORAGE_KEY);
            return data ? JSON.parse(data) : [];
        }

        // Display appointments
        function displayAppointments() {
            const appointments = getAppointments();
            const appointmentsList = document.getElementById('appointmentsList');

            if (appointments.length === 0) {
                appointmentsList.innerHTML = '<div class="no-appointments">No appointments booked yet</div>';
                updateStats(0, 0);
                return;
            }

            // Sort appointments by date
            appointments.sort((a, b) => new Date(a.date) - new Date(b.date));

            appointmentsList.innerHTML = appointments.map(apt => `
                <div class="appointment-card">
                    <div class="appointment-info">
                        <div class="appointment-detail">
                            <strong>👤 Name</strong>
                            ${apt.name}
                        </div>
                        <div class="appointment-detail">
                            <strong>📞 Phone</strong>
                            ${apt.phone}
                        </div>
                        <div class="appointment-detail">
                            <strong>✂️ Service</strong>
                            ${apt.service}
                        </div>
                        <div class="appointment-detail">
                            <strong>📅 Date</strong>
                            ${formatDate(apt.date)}
                        </div>
                        <div class="appointment-detail">
                            <strong>⏰ Time</strong>
                            ${apt.time}
                        </div>
                        <div class="appointment-detail">
                            <strong>📧 Email</strong>
                            ${apt.email}
                        </div>
                    </div>
                    ${apt.notes ? `<div class="appointment-detail"><strong>📝 Notes:</strong> ${apt.notes}</div>` : ''}
                    <button class="delete-btn" onclick="deleteAppointment(${apt.id})">Delete Appointment</button>
                </div>
            `).join('');

            // Update stats
            const upcoming = appointments.filter(apt => new Date(apt.date) >= new Date()).length;
            updateStats(appointments.length, upcoming);
        }

        // Update statistics
        function updateStats(total, upcoming) {
            document.getElementById('totalAppointments').textContent = total;
            document.getElementById('upcomingAppointments').textContent = upcoming;
        }

        // Delete appointment
        function deleteAppointment(id) {
            if (confirm('Are you sure you want to cancel this appointment?')) {
                let appointments = getAppointments();
                appointments = appointments.filter(apt => apt.id !== id);
                localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
                showAlert('✅ Appointment cancelled', 'success');
                displayAppointments();
                updateAnalytics();
            }
        }

        // Format date
        function formatDate(dateString) {
            const options = { year: 'numeric', month: 'long', day: 'numeric' };
            return new Date(dateString).toLocaleDateString(undefined, options);
        }

        // Clear all appointments (for testing)
        function clearAllAppointments() {
            if (confirm('Clear all appointments? This cannot be undone!')) {
                localStorage.removeItem(STORAGE_KEY);
                displayAppointments();
                showAlert('All appointments cleared', 'success');
            }
        }

        // Initialize app on load
        window.addEventListener('DOMContentLoaded', init);
    