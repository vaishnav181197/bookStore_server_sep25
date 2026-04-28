const books = require('../Models/bookModel')
const stripe = require('stripe')(process.env.STRIPE_SECRET)

exports.addBook = async (req, res) => {
    // console.log("Add Book API")
    try {
        const { title, author, noOfPages, image, price, discountPrice, abstract, publisher, language, isbn, category } = req.body
        const uploadImages = []
        const userMail = req.payload
        console.log(req.files)
        // console.log(uploadImg)
        req.files.map(item => uploadImages.push(item.filename) )
        console.log(title, author, noOfPages, image, price, discountPrice, abstract, publisher,
            language, isbn, category, uploadImages, userMail)
        const existingBook = await books.findOne({ userMail, title })
        console.log(uploadImages)
        if (existingBook) {
            res.status(401).json("You have already Added the book!")
        }
        else {
            const newBook = new books({
                title, author, noOfPages, image, price, discountPrice, abstract, publisher
                , language, isbn, category, uploadImg: uploadImages, userMail
            })
            await newBook.save()
            res.status(200).json("Book Added Successfully")
        }
        res.status(400).json("Wait")
    }
    catch (err) {
        console.log(err)
        res.status(500).json(err)
    }


}

//4 latest books
exports.homeBooksList = async (req, res) => {
    try {
        // console.log(req)
        const booklist = await books.find().sort({ _id: -1 }).limit(4)
        res.status(200).json(booklist)
    }
    catch (err) {
        console.log(err)
        res.status(500).json(err)
    }

}


//all books
exports.allBooksList = async (req, res) => {
    try {
        const userMail = req.payload
        const { search } = req.query
        console.log(search)
        let filter = {}
        search ? filter = { userMail: { $ne: userMail }, title: { $regex: search, $options: 'i' } } :
            filter = { userMail: { $ne: userMail } }
        const booklist = await books.find(filter)
        res.status(200).json(booklist)
    }
    catch (err) {
        console.log(err)
        res.status(500).json(err)
    }
}

//fetch book document by id
exports.getBookById = async (req, res) => {
    try {
        const { bid } = req.params
        const bookData = await books.findById(bid)
        res.status(200).json(bookData)
    }
    catch (err) {
        console.log(err)
        res.status(500).json(err)
    }

}

//fetch books added by authorised user
exports.getUserBooks = async (req, res) => {
    try {
        const usermail = req.payload
        const booklist = await books.find({ userMail: usermail })
        res.status(200).json(booklist)
    }
    catch (err) {
        console.log(err)
        res.status(500).json(err)
    }
}


//delete books by user
exports.deleteBookById = async (req, res) => {
    try {
        const { bid } = req.params
        const deleteBook = await books.findByIdAndDelete(bid)
        res.status(200).json("Book Deleted Successfully!!")
    }
    catch (err) {
        console.log(err)
        res.status(500).json(err)
    }
}

//book list purchased by user
exports.getBoughtBooks = async (req, res) => {
    try {
        const usermail = req.payload
        const boughtBookList = await books.find({ bought: usermail })
        res.status(200).json(boughtBookList)
    }
    catch (err) {
        console.log(err)
        res.status(500).json(err)
    }
}

//user buy book
exports.purchaseBookStripe = async (req, res) => {
    try {
        console.log("Inside purchase book-stripe controller")
        const { _id, title, author, noOfPages, image, price, discountPrice, abstract, publisher, language, isbn, uploadImg,
            category, userMail } = req.body
        const email = req.payload
        const updateBook = await books.findByIdAndUpdate({ _id }, {
            title, author, noOfPages, image, price, discountPrice, abstract, publisher, language, isbn, uploadImg,
            category, userMail, status: 'sold', bought: email
        }, { new: true })
        //checkout session
        const line_items = [{
            price_data: {
                currency: 'usd',
                product_data: {
                    name: title,
                    images: [image],
                    description: `${author} | ${publisher}`
                },

                unit_amount: Math.round(discountPrice * 100)
            },
            quantity: 1
        }]
        const  metadata= {
                    title, author, noOfPages, image, price, discountPrice, abstract, publisher, language, isbn, uploadImg,
                    category, userMail, status: 'sold', bought: email
                }
        const session = await stripe.checkout.sessions.create({
            // success_url: "http://localhost:5173/payment-success",
            // cancel_url: "http://localhost:5173/payment-error",
            success_url: "https://bookstore-sep25.vercel.app/payment-success",
            cancel_url: "https://bookstore-sep25.vercel.app/payment-error",
            payment_method_types: ['card'],
            line_items,
            metadata,
            mode: 'payment'
        })
        // console.log(session)
        res.status(200).json({checkoutPaymentUrl:session?.url})

    }
    catch (err) {
        console.log(err)
        res.status(500).json(err)
    }

}

//Admin Related Book APIs

exports.getAdminAllBooks = async (req, res) => {
    try {
        const booklist = await books.find()
        res.status(200).json(booklist)
    }
    catch (err) {
        console.log(err)
        res.status(500).json(err)
    }
}

exports.approveBook = async (req, res) => {
    try {
        const { bid } = req.params
        const updatedBook = await books.findByIdAndUpdate(bid, { status: "approved" }, { new: true })
        updatedBook.save()
        res.status(200).json(updatedBook)
    }
    catch (err) {
        console.log(err)
        res.status(500).json(err)
    }
}

