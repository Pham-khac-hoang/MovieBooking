import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface ShowtimeItem {
  id: string;
  cinemaName: string;
  room: string;
  date: string;
  time: string;
  price: number;
  bookedSeats: string[];
}

export interface MovieItem {
  id: string;
  title: string;
  poster: string;
  genre: string;
  duration: number;
  rating: number;
  ageLimit: string;
  description: string;
  status: 'now_showing' | 'coming_soon';
  showtimes: ShowtimeItem[];
}

interface BookingState {
  movie: MovieItem | null;
  showtime: ShowtimeItem | null;
  selectedSeats: string[];
}

const initialState: BookingState = {
  movie: null,
  showtime: null,
  selectedSeats: [],
};

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    setBookingMovie: (state, action: PayloadAction<MovieItem>) => {
      state.movie = action.payload;
      state.showtime = null;
      state.selectedSeats = [];
    },
    setBookingShowtime: (state, action: PayloadAction<ShowtimeItem>) => {
      state.showtime = action.payload;
      state.selectedSeats = [];
    },
    toggleSeat: (state, action: PayloadAction<string>) => {
      const seat = action.payload;
      if (state.showtime?.bookedSeats.includes(seat)) return;

      if (state.selectedSeats.includes(seat)) {
        state.selectedSeats = state.selectedSeats.filter((s) => s !== seat);
      } else {
        state.selectedSeats.push(seat);
      }
    },
    resetBooking: (state) => {
      state.movie = null;
      state.showtime = null;
      state.selectedSeats = [];
    },
  },
});

export const { setBookingMovie, setBookingShowtime, toggleSeat, resetBooking } =
  bookingSlice.actions;
export default bookingSlice.reducer;