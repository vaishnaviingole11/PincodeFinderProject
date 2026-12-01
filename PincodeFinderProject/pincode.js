function getAddress() {

    let pincode = document.getElementById("pincode").value;

    if (!/^\d{6}$/.test(pincode)) {
        document.getElementById("result").innerHTML =
            "Please enter valid 6 digit PIN Code";
        return;
    }

    fetch("https://api.postalpincode.in/pincode/" + pincode)

    .then(response => response.json())

    .then(data => {

        let result = document.getElementById("result");

        if (data[0].Status === "Success") {

            let offices = data[0].PostOffice;

            result.innerHTML = "";

            offices.forEach(office => {

                result.innerHTML += `
                    <hr>
                    <p><b>Area:</b> ${office.Name}</p>
                    <p><b>District:</b> ${office.District}</p>
                    <p><b>State:</b> ${office.State}</p>
                    <p><b>Country:</b> ${office.Country}</p>
                    <p><b>PIN Code:</b> ${office.Pincode}</p>
                `;

            });

        } else {
            result.innerHTML = "PIN Code Not Found!";
        }

    })

    .catch(error => {
        document.getElementById("result").innerHTML =
            "Something went wrong!";
        console.log(error);
    });

}