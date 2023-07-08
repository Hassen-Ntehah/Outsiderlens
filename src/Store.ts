import { create } from "zustand";
interface Book {
  title: string;
  authors: string[];
  year: string;
  id: string;
  Src: string;
}
interface BookState {
  bookData: Book[];
  cate: string;
  page: number;
  search: any;
  favoriteBook: Book[];
  clickedBookid: string[];
  setClickedBookid: (ClickedBookid: string[]) => void;
  setBookData: (bookData: Book[]) => void;
  setfavoriteBook: (favoriteBook: Book[]) => void;
  setCate: (Cata: string) => void;
  setPage: (page: number) => void;
  setSearch: (search: any) => void;
}

const useStore = create<BookState>()((set) => ({
  bookData: [],
  cate: "",
  page: 40,
  search: "superman",
  favoriteBook: [],
  clickedBookid: [],
  setClickedBookid: (clickedBookid) => set({ clickedBookid: clickedBookid }),
  setBookData: (bookData) => set({ bookData: bookData }),
  setfavoriteBook: (favoriteBook) => set({ favoriteBook: favoriteBook }),
  setCate: (cate) => set({ cate: cate }),
  setPage: (page) => set({ page: page }),
  setSearch: (search) => set({ search: search }),
}));

export default useStore;
