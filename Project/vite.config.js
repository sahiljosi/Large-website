import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server:{    /*backend setup  now start from server */

proxy:{
  "/api":{
    target:"http://localhost:5000" ,
     changeOrigin: true,                  //url for work local host
  },
  "/uploads":{         //frontend image show 
    target:"http://localhost:5000",
     changeOrigin: true,   
    

  }
  
}
  }
})
