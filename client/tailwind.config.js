/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      backgroundImage:{
        'world-map':"https://t3.ftcdn.net/jpg/03/15/44/56/360_F_315445649_00DrF55vABpPacVw63X6Cqq00UWNMWqD.jpg",
      }
    },
  },
  plugins: [],
}