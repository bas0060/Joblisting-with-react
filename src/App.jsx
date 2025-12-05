import React from 'react'
import { 
  Route, 
  createBrowserRouter, 
  RouterProvider, 
  createRoutesFromElements 
} from 'react-router-dom'
import Homepage from './pages/Homepage'
import MainLayout from './Layout/MainLayout'
import JobsPage from './pages/JobsPage'
import NotFound from './pages/NotFound'
import JobPage, {JobLoader} from './pages/JobPage'
import AddJobpage from './pages/AddJobpage'
import EditJobPage from './pages/EditJobPage'


const App = () => {
  // Add new job
  const addJob = async (newJob) => {
    const res = await fetch('/api/jobs', {
      method: 'POST', 
      'Content-Type': 'application/json',
      body: JSON.stringify(newJob),
    })
    return
  }

  // Delete job
  const deleteJob = async (id) => {
    const res = await fetch(`/api/jobs/${id}`, {
      method: 'DELETE', 
    })
    return
     
  }

  // Update job
  const updateJob = async (job) => {
    const res = await fetch(`/api/jobs/${job.id}`, {
      method: 'PUT', 
      'Content-Type': 'application/json',
      body: JSON.stringify(job),
    })
    return
  }
  
  const router = createBrowserRouter(
    createRoutesFromElements( 
     <Route path='/' element={<MainLayout />}>
       <Route index element={<Homepage />}/>
       <Route path='/jobs' element={<JobsPage />}/>
       <Route path='/add-job' element={<AddJobpage addJobSubmit = {addJob} />}/>
       <Route 
          path='/edit-job/:id' 
          element={<EditJobPage updateJobSubmit={updateJob} />} 
          loader={JobLoader}
       />
       <Route 
          path='/jobs/:id' 
          element={<JobPage deleteJob={deleteJob}/>} 
          loader={JobLoader}
       />
       <Route path='*' element={<NotFound />}/>
     </Route> 
    )
  )
  
  return <RouterProvider router = {router}/>
}

export default App
