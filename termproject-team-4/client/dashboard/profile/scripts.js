// Get user ID globally
const user_id = JSON.parse(localStorage.getItem("user")).user_id;

// Function to update profile information on page load
const updateProfileInfo = () => {
    const xhttp = new XMLHttpRequest();
    xhttp.open("GET", `/user-profile?user_id=${encodeURIComponent(user_id)}`, true);

    xhttp.onreadystatechange = function () {
        if (this.readyState === 4) {
            if (this.status === 200) {
                const user = JSON.parse(xhttp.responseText);
                setProfileFormData(user);
            } else {
                console.log("Failed to fetch user data");
            }
        }
    };

    xhttp.send();
};

// Function to populate the form with the fetched data
const setProfileFormData = (user) => {
    document.getElementById("displayName").value = user.display_name || "";
    document.getElementById("bio").value = user.bio || "";
    document.getElementById("dob").value = user.dob || "";
    document.getElementById("gender").value = user.gender || "preferNotToSay";
};

// Function to handle profile information update
const updateProfileInfoHandler = () => {
    const displayName = document.getElementById("displayName").value;
    const bio = document.getElementById("bio").value;
    const dob = document.getElementById("dob").value;
    const gender = document.getElementById("gender").value;

    const xhttp = new XMLHttpRequest();
    const params = `displayName=${encodeURIComponent(displayName)}&bio=${encodeURIComponent(bio)}&dob=${encodeURIComponent(dob)}&gender=${encodeURIComponent(gender)}`;
    const url = `/update-profile?user_id=${encodeURIComponent(user_id)}`;

    xhttp.open("POST", url, true);

    xhttp.onreadystatechange = function () {
        if (xhttp.readyState === 4) {
            if (xhttp.status === 200) {
                const response = JSON.parse(xhttp.responseText);
                alert(response.message); // Notify the user about the success
            } else {
                const response = JSON.parse(xhttp.responseText);
                alert(response.message); // Notify the user about the failure
            }
        }
    };

    xhttp.send(params);
};

// Event listener for saving the profile information
document.getElementById("saveProfileBtn").addEventListener("click", function (e) {
    e.preventDefault();
    updateProfileInfoHandler();
});

// Update profile info on page load
document.addEventListener("DOMContentLoaded", updateProfileInfo);
