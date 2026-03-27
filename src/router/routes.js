import EditView from "../components/EditView.vue";


export default [
    {
        path: '/',
        name: 'Edit View',
        component: () => import('../components/EditView.vue')
    },
    {
        path: '/:pathMatch(.*)*',
        name: 'Field View',
        component: () => import('../components/EditView.vue')
    }
];