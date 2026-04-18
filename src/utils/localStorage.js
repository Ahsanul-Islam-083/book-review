import { toast } from "react-toastify";

export const getStoredBook = () => {
    const storedBook = localStorage.getItem('book');
    if (storedBook) {
        return JSON.parse(storedBook);
    }
    return [];
}
export const getWishStoredBook = () => {
    const storedWishBook = localStorage.getItem('wish');
    if (storedWishBook) {
        return JSON.parse(storedWishBook);
    }
    return [];
}

export const saveBookData = id => {
    const storedBookData = getStoredBook();
    const isExist = storedBookData.find(bookId=>bookId === id);
    if (isExist) {
        toast.warn('Already Exists!');
    }
    if (!isExist) {
        toast.success('Successfully added to the Readlists!')
        storedBookData.push(id);
        localStorage.setItem('book',JSON.stringify(storedBookData))
    }
}
export const saveWishlistBookData = id => {
    const storedBookData = getStoredBook();
    const storedWishBook =getWishStoredBook();
    const isExist = storedBookData.find(bookId=>bookId === id);
    const isWished = storedWishBook.find(bkId=>bkId===id);
    if (isExist) {
        toast.warn('Already Exists In Readlist!');
    }
    if (isWished) {
        toast.warn('Already Exists In Wishlist!');
    }if (!isWished) {
        if (!isExist) {
            toast.success('Successfully added to the Wishlists!')
            storedWishBook.push(id);
            localStorage.setItem('wish',JSON.stringify(storedWishBook))
        }
    }
}