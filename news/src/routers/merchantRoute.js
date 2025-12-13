// import express from "express"


// const router = express.Router();
// router.post("/", async (req, res) => {
//     try {
//         const { name, city, startYear } = req.body;
//         if (!name || !city) {
//             return res.status(400).json({ message: "name and city are required" });
//         }
//         const merchant = await Merchant.create({
//             name,
//             city,
//             startYear
//         })
//         res.status(201).json(merchant);
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// });
// export default router;