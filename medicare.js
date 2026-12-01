


/* ========================================== 
MEDICARE FRONT-END JAVASCRIPT 
========================================== */ 
/* ========================================== 
GENERAL DEMO MESSAGE 
========================================== */ 
function showDemo(message) { 
    alert(message); 
    } 
    /* ========================================== 
    MOBILE MENU 
    ========================================== */ 
    function toggleMenu() { 
    const nav = document.getElementById("nav"); 
    if (!nav) return; 
    if (nav.style.display === "flex") { 
    nav.style.display = "none"; 
        } else { 
            nav.style.display = "flex"; 
        } 
    } 
     
     
    /* ========================================== 
       PATIENT REGISTRATION v
       ========================================== */ 
     
    function registerPatient(event) { 
     
        event.preventDefault(); 
     
        const nameInput = 
            document.getElementById("fullName"); 
     
        const resultBox = 
            document.getElementById("registrationResult"); 
     
        if (!nameInput || !resultBox) return; 
     
        const name = 
            nameInput.value.trim(); 
     
        if (name === "") { 
     
            alert( 
                "Please enter the patient's full name." 
            ); 
     
            return; 
        } 
     
     
        const randomNumber = 
            Math.floor( 
                100000 + Math.random() * 900000 
            ); 
     
     
        const medicareID = 
            "MED-" + randomNumber; 
     
     
        resultBox.classList.remove("hidden"); 
     
     
        resultBox.innerHTML = ` 
     
            <h3> 
                Registration Complete ✓ 
            </h3> 
     
            <p> 
                Welcome, 
                <strong>${name}</strong>. 
            </p> 
     
            <p> 
                Your demonstration Medicare ID is: 
            </p> 
     
            <h3> 
                ${medicareID} 
            </h3> 
     
            <p> 
                Keep your PIN and password private. 
            </p> 
     
            <br> 
     
            <a href="patient.html" 
               class="btn primary"> 
     
                Open Patient Portal 
     
            </a> 
     
        `; 
    } 
     
     
    /* ========================================== 
       DOCTOR — FIND PATIENT 
       ========================================== */ 
     
    function findPatient() { 
     
        const searchInput = 
            document.getElementById("patientSearch"); 
     
        const resultBox = 
            document.getElementById("patientFound"); 
     
        if (!searchInput || !resultBox) return; 
     
        const value = 
            searchInput.value.trim(); 
     
     
        if (value === "") { 
     
            resultBox.classList.remove("hidden"); 
     
            resultBox.innerHTML = ` 
     
                <strong> 
                    Please enter a Medicare ID 
                    or phone number. 
                </strong> 
     
            `; 
     
            return; 
        } 
     
     
        resultBox.classList.remove("hidden"); 
     
     
        resultBox.innerHTML = ` 
     
            <h3> 
                Patient Found ✓ 
            </h3> 
     
            <p> 
                <strong> 
                    Judith Ngulube 
                </strong> 
            </p> 
     
            <p> 
                Medicare ID: 
                <strong> 
                    MED-000125 
                </strong> 
            </p> 
     
            <p> 
                Patient identity confirmation 
                is required before opening 
                the medical record. 
            </p> 
     
            <button 
                class="btn primary" 
                onclick="confirmPatient()"> 
     
                Confirm Patient 
     
            </button> 
     
        `; 
    } 
     
     
    /* ========================================== 
       CONFIRM PATIENT 
       ========================================== */ 
     
    function confirmPatient() { 
     
        const resultBox = 
            document.getElementById("patientFound"); 
     
        if (!resultBox) return; 
     
     
        resultBox.innerHTML = ` 
     
            <h3> 
                Patient Identity Confirmed ✓ 
            </h3> 
     
            <p> 
                The patient has been identified 
                for this consultation. 
            </p> 
     
            <p> 
                The doctor may now access the 
                authorized medical record. 
            </p> 
     
            <br> 
     
            <a href="medical-record.html" 
               class="btn primary"> 
     
                Open Medical Record 
     
            </a> 
     
        `; 
    } 
     
     
    /* ========================================== 
       RECEPTIONIST — SEARCH PATIENT 
       ========================================== */ 
     
    function receptionSearch() { 
     
        const input = 
            document.getElementById("receptionSearch"); 
     
        const result = 
            document.getElementById("receptionResult"); 
     
        if (!input || !result) return; 
     
        const value = 
            input.value.trim(); 
     
     
        if (value === "") { 
     
            result.classList.remove("hidden"); 
     
            result.innerHTML = ` 
     
                <strong> 
                    Please enter a Medicare ID 
                    or phone number. 
                </strong> 
     
            `; 
     
            return; 
        } 
     
     
        result.classList.remove("hidden"); 
     
     
        result.innerHTML = ` 
     
            <h3> 
                Patient Found ✓ 
            </h3> 
     
            <p> 
                <strong> 
                    Judith Ngulube 
                </strong> 
            </p> 
     
            <p> 
                Medicare ID: 
                MED-000125 
            </p> 
     
            <p> 
                Account status: 
                <strong> 
                    Active 
                </strong> 
            </p> 
     
            <button 
                class="btn secondary" 
                onclick="showDemo( 
                    'Patient administrative information opened.' 
                )"> 
     
                View Basic Information 
     
            </button> 
     
        `; 
    } 
     
     
    /* ========================================== 
       FAMILY — ADD DEPENDENT 
       ========================================== */ 
     
    function addDependent() { 
     
        const name = 
            document.getElementById("dependentName"); 
     
        const relationship = 
            document.getElementById("relationship"); 
     
        const dob = 
            document.getElementById("dependentDOB"); 
     
        const result = 
            document.getElementById("dependentResult"); 
     
     
        if ( 
            !name || 
            !relationship || 
            !dob || 
            !result 
        ) { 
            return; 
        } 
     
     
        const fullName = 
            name.value.trim(); 
     
        const relation = 
            relationship.value; 
     
        const dateOfBirth = 
            dob.value; 
     
     
        if ( 
            fullName === "" || 
            relation === "" || 
            dateOfBirth === "" 
        ) { 
     
            alert( 
                "Please complete all required fields." 
            ); 
     
            return; 
        } 
     
     
        const randomNumber = 
            Math.floor( 
                100000 + Math.random() * 900000 
            ); 
     
     
        const dependentID = 
            "MED-" + randomNumber; 
     
     
        result.classList.remove("hidden"); 
     
     
        result.innerHTML = ` 
     
            <h3> 
                Family Member Added ✓ 
            </h3> 
     
            <p> 
                <strong> 
                    ${fullName} 
                </strong> 
            </p> 
     
            <p> 
                Relationship: 
                ${relation} 
            </p> 
     
            <p> 
                Medicare ID: 
                <strong> 
                    ${dependentID} 
                </strong> 
            </p> 
     
            <p> 
                This is a front-end demonstration. 
            </p> 
     
        `; 
     
     
        name.value = ""; 
     
        relationship.value = ""; 
     
        dob.value = ""; 
    } 
     
     
    /* ========================================== 
       ADMIN — CREATE STAFF 
       ========================================== */ 
     
    function createStaff() { 
     
        const name = 
            document.getElementById("staffName"); 
     
        const staffID = 
            document.getElementById("staffID"); 
     
        const role = 
            document.getElementById("staffRole"); 
     
        const result = 
            document.getElementById("staffResult"); 
     
     
        if ( 
            !name || 
            !staffID || 
            !role || 
            !result 
        ) { 
            return; 
        } 
     
     
        const staffName = 
            name.value.trim(); 
     
        const id = 
            staffID.value.trim(); 
     
        const staffRole = 
            role.value; 
     
     
        if ( 
            staffName === "" || 
            id === "" || 
            staffRole === "" 
        ) { 
     
            alert( 
                "Please complete all staff account fields." 
            ); 
     
            return; 
        } 
     
     
        result.classList.remove("hidden"); 
     
     
        result.innerHTML = ` 
     
            <h3> 
                Staff Account Created ✓ 
            </h3> 
     
            <p> 
                <strong> 
                    ${staffName} 
                </strong> 
            </p> 
     
            <p> 
                Staff ID: 
                ${id} 
            </p> 
     
            <p> 
                Role: 
                ${staffRole} 
            </p> 
     
            <p> 
                Account status: 
                <strong> 
                    Pending activation 
                </strong> 
            </p> 
     
        `; 
     
     
        name.value = ""; 
     
        staffID.value = ""; 
     
        role.value = ""; 
    } 
     
     
    /* ========================================== 
       LOGIN 
       ========================================== */ 
     
    function medicareLogin() { 
     
        const role = 
            document.getElementById("loginRole"); 
     
        const id = 
            document.getElementById("loginID"); 
     
        const password = 
            document.getElementById("loginPassword"); 
     
        const pin = 
            document.getElementById("loginPIN"); 
     
        const result = 
            document.getElementById("loginResult"); 
     
     
        if ( 
            !role || 
            !id || 
            !password || 
            !pin || 
            !result 
        ) { 
            return; 
        } 
     
     
        const selectedRole = 
            role.value; 
     
        const userID = 
            id.value.trim(); 
     
        const userPassword = 
            password.value.trim(); 
     
        const userPIN = 
            pin.value.trim(); 
     
     
        /* CHECK REQUIRED FIELDS */ 
     
        if ( 
            selectedRole === "" || 
            userID === "" || 
            userPassword === "" || 
            userPIN === "" 
        ) { 
     
            result.classList.remove("hidden"); 
     
            result.innerHTML = ` 
     
                <strong> 
                    Please complete all login fields. 
                </strong> 
     
            `; 
     
            return; 
        } 
     
     
        /* DEMO LOGIN */ 
     
        let destination = ""; 
     
        let roleName = ""; 
     
     
        if (selectedRole === "patient") { 
     
            destination = 
                "patient.html"; 
     
            roleName = 
                "Patient"; 
     
        } 
     
     
        else if (selectedRole === "doctor") { 
     
            destination = 
                "doctor.html"; 
     
            roleName = 
                "Doctor"; 
     
        } 
     
     
        else if ( 
            selectedRole === "receptionist" 
        ) { 
     
            destination = 
                "receptionist.html"; 
     
            roleName = 
                "Receptionist"; 
     
        } 
     
     
        else if (selectedRole === "admin") { 
     
            destination = 
                "admin.html"; 
     
            roleName = 
                "Administrator"; 
     
        } 
     
     
        result.classList.remove("hidden"); 
     
     
        result.innerHTML = ` 
     
            <h3> 
                Login Successful ✓ 
            </h3> 
     
            <p> 
                Welcome to the 
                <strong>${roleName}</strong> 
                portal. 
            </p> 
     
            <br> 
     
            <a href="${destination}" 
               class="btn primary"> 
     
                Continue 
     
            </a> 
     
        `; 
    } 
     
     
    /* ========================================== 
       USSD SIMULATION 
       ========================================== */ 
     
    let ussdStep = 0; 
     
     
    function ussdNext() { 
     
        const input = 
            document.getElementById("ussdInput"); 
     
        const title = 
            document.getElementById("ussdTitle"); 
     
        const text = 
            document.getElementById("ussdText"); 
     
        const button = 
            document.querySelector( 
                ".phone-screen button" 
            ); 
     
     
        if ( 
            !input || 
            !title || 
            !text 
        ) { 
            return; 
        } 
     
     
        /* PIN SCREEN */ 
     
        if (ussdStep === 0) { 
     
            const pin = 
                input.value.trim(); 
     
     
            if ( 
                pin === "" || 
                pin.length !== 4 
            ) { 
     
                alert( 
                    "Enter a 4-digit PIN." 
                ); 
     
                return; 
            } 
     
     
            ussdStep = 1; 
     
     
            title.textContent = 
                "Medicare Menu"; 
     
     
            text.innerHTML = ` 
     
                1. My Profile<br> 
                2. Appointments<br> 
                3. Patient ID<br> 
                4. Help 
     
            `; 
     
     
            input.value = ""; 
     
            input.placeholder = 
                "Enter option"; 
     
            input.maxLength = 1; 
     
            return; 
        } 
     
     
        /* MENU SCREEN */ 
     
        const option = 
            input.value.trim(); 
     
     
        if ( 
            option !== "1" && 
            option !== "2" && 
            option !== "3" && 
            option !== "4" 
        ) { 
     
            alert( 
                "Please enter an option from 1 to 4." 
            ); 
     
            return; 
        } 
     
     
        if (option === "1") { 
     
            title.textContent = 
                "My Profile"; 
     
            text.innerHTML = ` 
     
                Name: Judith Ngulube<br> 
                Medicare ID: MED-000125<br> 
                Status: Active 
     
            `; 
     
        } 
     
     
        else if (option === "2") { 
     
            title.textContent = 
                "Appointments"; 
     
            text.innerHTML = ` 
     
                No upcoming appointments 
                in this demonstration. 
     
            `; 
     
        } 
     
     
        else if (option === "3") { 
     
            title.textContent = 
                "Patient ID"; 
     
            text.innerHTML = ` 
     
                Your Medicare ID is:<br><br> 
     
                <strong> 
                    MED-000125 
                </strong> 
     
            `; 
     
        } 
     
     
        else if (option === "4") { 
     
            title.textContent = 
                "Help"; 
     
            text.innerHTML = ` 
     
                Contact your healthcare facility 
                for assistance with your account. 
     
            `; 
     
        } 
     
     
        input.style.display = 
            "none"; 
     
     
        if (button) { 
     
            button.style.display = 
                "none"; 
     
        } 
    } 
     
    /* ========================================== 
    PAGE LOADED 
    ========================================== */ 
    document.addEventListener( 
    "DOMContentLoaded", 
    function () { 
    console.log( 
    "Medicare front-end loaded successfully." 
    ); 
    } 
    ); 