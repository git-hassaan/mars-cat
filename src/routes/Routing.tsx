import { Route, Routes, BrowserRouter } from 'react-router-dom';
import ProjectList from 'src/pages/projects/ProjectList';
import Home from 'src/pages/home/Home';
import CreateProject from 'src/pages/projects/CreateProject';
import HomeHeader from 'src/components/header/HomeHeader';


function Routing() {

    const withHomeHeader = (Component: any) => {
        return (props: any) => (
            <div>
                <HomeHeader {...props} />
                <Component {...props} />
            </div>
        );
    };

    const ProjectListWithHeader = withHomeHeader(ProjectList);
    const CreateProjectWithHeader = withHomeHeader(CreateProject);

    return (
        <BrowserRouter>
            <div>
                <Routes>
                    <Route path="/" element={<ProjectListWithHeader />} />
                    <Route path="/home" element={<Home />} />
                    <Route path="/create-project" element={<CreateProjectWithHeader />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default Routing;