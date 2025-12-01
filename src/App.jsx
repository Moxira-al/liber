import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { MainLayout } from './layout/MainLayout'
import { main_pages } from './router/main-router'

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          {main_pages.map((route,i) => (
            <Route
              index={route.path ? false : true}
              key={i}
              path={route.path}
              element={route.component}
            />
          ))}
        </Route>
      </Routes>
    </>
  )
}

export default App