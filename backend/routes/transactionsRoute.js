import express from "express"
import { getTransactionsByUserId ,cretaeTransaction,deleteTransacion,getSumaaryByUserId} from "../controller/transactionControler.js"

const router=express.Router()

router.get("/:user_id",getTransactionsByUserId);
router.post("/", cretaeTransaction);
router.delete("/:id", deleteTransacion);
router.get("/summary/:user_id", getSumaaryByUserId);

export default router