import App from "../App"
import Dashboard from "./Dashboard";
import { Error } from "./Error";
import { Home } from "./Home";
import { Login } from "./Login";
import { ManageUsers } from "./ManageUsers";
import { NewPlacement } from "./NewPlacement";
import { NewUpdate } from "./NewUpdate";
import { PlacementDetail } from "./PlacementDetails";
import { Placements } from "./Placements";
import { ProtectedRoute } from "./ProtectedRoute";
import { StudentRegister } from "./register/StudentRegister";
import { TeacherRegister } from "./register/TeacherRegister";
import { RoleRoute } from "./RoleRoute";
import { Updates } from "./Updates";
import { EditUsers } from "./EditUsers";
 const Routes =[
    {
        path :"/",
        element:<App />,
        errorElement :<Error />,
        children:[
            {
                index:true,
                element:<Home />
            },
            {
                path:'/register/student',
                element:<StudentRegister />
            }, 
            {
                path:'/register/teacher',
                element:<TeacherRegister />
            },
            {
                path: '/login',
                element:<Login />
            },
            {
                path:'/updates',
                element:<ProtectedRoute>
            <Updates />
          </ProtectedRoute>
            },
            {
                path:'/new-Updates',
                element:<RoleRoute allowedRole="teacher">
                <NewUpdate />
                </RoleRoute>
            },
            {
                path:'/placements',

                element:<ProtectedRoute>
                <Placements />
                </ProtectedRoute>
            },
            {
                path:'/placements/:id',
                element:<ProtectedRoute>
                <PlacementDetail />
                </ProtectedRoute>
            },{
                path:'/new-Placement',
                element:<RoleRoute allowedRole="teacher">
                <NewPlacement />    
                </RoleRoute>
            },
            {
                path:'/admin/manage-users',
                element:<RoleRoute allowedRole="admin">
                        <ManageUsers />
                </RoleRoute>
                
            },
            {
                path:'/admin/manage-users/edit/:id',
                element:<RoleRoute allowedRole="admin">
                        <EditUsers />
                </RoleRoute>
                
            },
            {
                path :"/dashboard",
                element:<ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
            }
            
        

        ]
    }
]

export default Routes;