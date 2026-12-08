// FOR IN LOOP
const user = {
    username: 'immanuel',
    email: 'ima@gmail.com',
};

for (let key in user) {
    console.log(key);
    console.log(user[key]); // user['username'] ---> user['email']
}