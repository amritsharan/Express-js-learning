const express = require('express');
const app = express();

// If you have a logger middleware, import or define it here
// Example logger middleware:
const logger = (req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
};

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.use(logger);

// Use 'app' instead of 'router' for these routes
app.get('/', (req, res) => {
    res.send('Home Page');
});

app.post('/', (req, res) => {    
    const isvalid = true;
    if (isvalid) {
        // Make sure 'users' is defined and accessible here
        // If not, remove or fix this line
        // users.push({ name: req.body.name });
        res.redirect('/users');
    } else {
        console.log("Error");
        res.redirect('/users/new');
    }
});

const userRouter = require('./routes/users');
app.use('/users', userRouter);

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});

