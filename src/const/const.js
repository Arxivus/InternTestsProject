const AppRoutes = {
    'Main': '/',
    'Login': '/login',
    'Register': '/register',
    'Profile': '/profile',
    'TestConstructor': '/constructor',
    'TestResult': '/result',
    'MyTests': '/my-tests',
    'PublicTest': '/public-test',
    'Results': '/results',
}

const userRoles = {
    STUDENT: 'student',
    ORGANIZER: 'orginazer',
    HR: 'HR',
    ADMIN: 'admin'
}

const sidebarOptions = {
    ORGANIZER: [
        { name: 'Мои тесты', iconUrl: '', appRoute: `${AppRoutes.MyTests}` },
        { name: 'Конструктор', iconUrl: '', appRoute: `${AppRoutes.TestConstructor}` },
        { name: 'Результаты', iconUrl: '', appRoute: `${AppRoutes.Results}` },
    ],

}

export {
    userRoles,
    AppRoutes,
    sidebarOptions
}