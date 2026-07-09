import test from "@playwright/test";

test('serialization', async () => {

    const employee = {
        id: 102,
        name: "surya",
        city: "hyderabad",
        skills: [
            "java",
            "python",
            "javascript",
            "api testing",
        ],
        "mobile no": "1276798039",


    id: 103,
        name: "karthik",
        city: "hyderabad",
        skills: [
            "java",
            "python",
            "javascript",
            "api testing",
        ],
        "mobile no": "1276798039",


    id: 104,
        name: "sai",
        city: "hyderabad",
        skills: [
            "java",
            "python",
            "javascript",
            "api testing",
        ],
        "mobile no": "3476798039",







        id: 105,
        name: "yuva",
        city: "hyderabad",
        skills: [
            "java",
            "python",
            "javascript",
            "api testing",
        ],
        "mobile no": "5676798039"
    
    };
    


    Find the employee with id 102
   const employee = users.find(u => u.id === 102);

   if (employee) {

      // Serialize (Object -> JSON String)
      const jsonData = JSON.stringify(employee, null, 2);

       console.log("Serialized JSON:");
       console.log(jsonData);

    } else {
       console.log("employee not found");
   }

});