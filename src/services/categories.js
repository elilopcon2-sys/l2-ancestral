import { collection, getDocs, orderBy, query } from "firebase/firestore"
import { db } from "../firebase/db"


export const getCategories = async () => {

  const categoriesCollection = collection(db, "categories")

  const categoriesQuery = query(
    categoriesCollection,
    orderBy("order")
  )

  const snapshot = await getDocs(categoriesQuery)

  const categories = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data()
  }))

  return categories
}