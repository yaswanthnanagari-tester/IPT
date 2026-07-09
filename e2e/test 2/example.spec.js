// import { test } from '@playwright/test';
// import users from '../../user.json';

// test('Print mobile number for id 102', async () => {
//   const user = users.find(u => u.id === 102);

//   if (user) {
//     console.log('Mobile Number:', user.mobileNo);
//   } else {
//     console.log('User not found');
//   }
// });


// import { test } from '@playwright/test';
// import users from '../../user.json';

// test('Print mobile number & name & skills for id 102', async () => {

//     const user = users.find(u => u.id === 102);

//     if (user) {
//         console.log("ID:", user.id);
//         console.log("Name:", user.name);
//         console.log("Mobile:", user["mobile no"]);
//         console.log("Skills:", user.skills);
//     } else {
//         console.log("User not found");
//     }

// });


// import { test } from '@playwright/test';
// import users from '../../user.json';

// test('Print mobile number & name & skills for id 102', async () => {
//     const user = users.find(u => u.id === 102);
//     if (user) {
//         console.log('ID:', user.id);
//         console.log('Name:', user.name);
//         console.log('City:', user.city);
//         console.log('Mobile:', user['mobile no'] ?? user.mobileNo ?? user.mobile);
//         console.log('Skills:', user.skills);
//     } else {
//         console.log('User not found');
//     }
// });


// import { test } from '@playwright/test';
// import users from '../../user.json';

// test('Serialization', async () => {

//     // Find the user with id 102
//     const user = users.find(u => u.id === 102);

//     if (user) {

//         // Serialize (Object -> JSON String)
//         const jsonData = JSON.stringify(user, null, 2);

//         console.log("Serialized JSON:");
//         console.log(jsonData);

//     } else {
//         console.log("User not found");
//     }

// });


import { test } from '@playwright/test';
import users from '../../user.json';

test('Check API Testing skill using serialization', async () => {

    // Find user with ID 102
    const user = users.find(u => u.id === 102);

    if (user) {

        // Serialization (Object → JSON String)
        const jsonData = JSON.stringify(user, null, 2);
        console.log("Serialized User:");
        console.log(jsonData);

        // Check whether the user has API Testing skill
        if (user.skills.includes("API Testing")) {
            console.log("ID 102 has API Testing skill");
        } else {
            console.log("ID 102 does NOT have API Testing skill");
        }

    } else {
        console.log("User not found");
    }

});