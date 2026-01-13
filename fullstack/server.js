const express= require("express");
const mangoose= require("mangoose");
const cors= require("cors");

const app= express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/simpleapp")
.then(() => console.log("Database connected"))
.catch(err => console.log(err));

const FormSchema = new mongoose.Schema({
    name: String,
    email:String,
    message: String
});

const Form = mangoose.model("Form", FormSchema);

app.post("/submit", async (req,res) => {
    const { name,email,message } = req.body;
    await Form.create({ name,email, message });
    console.log(`New form submitted by ${name}`);
    res.json({ message: "Thank you for filling this form!"});
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});