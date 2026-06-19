import {create } from 'zustand'
import { persist } from 'zustand/middleware'


const useFile = create(persist(
    (set) => ({
        files:[],
        setFile: (file) => set((state) => ({ files: [...state.files, file] })),
      
        updateFile: (id, updatedFile) => set((state) => ({
            files: state.files.map((file) => (file.id === id ? { ...file, ...updatedFile } : file))
        })),
        deleteFile:(id)=> set((state) => ({
            files: state.files.filter((file) => file.id !== id)
        }))
    }),
    
    { name: 'file-storage' }
))

export default useFile