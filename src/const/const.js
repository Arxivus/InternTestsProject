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
    'AnswersVerify': '/answers-verify'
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
        { name: 'Очередь проверки', iconUrl: '', appRoute: `${AppRoutes.AnswersVerify}` },
    ],

}

export {
    userRoles,
    AppRoutes,
    sidebarOptions
}