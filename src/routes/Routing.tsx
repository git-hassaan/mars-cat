import { Route, Link, Routes, BrowserRouter } from 'react-router-dom';
import ProjectList from 'src/pages/projects/ProjectList';
import Home from 'src/pages/home/Home';
import CreateProject from 'src/pages/projects/CreateProject';
import Header from 'src/components/header/Header';


function Routing() {

    const withHeader = (Component: any) => {
        return (props: any) => (
            <div>
                <Header {...props} />
                <Component {...props} />
            </div>
        );
    };

    const ProjectListWithHeader = withHeader(ProjectList);
    //   const HomeWithHeader = withHeader(Home);
    const CreateProjectWithHeader = withHeader(CreateProject);


    return (
        <BrowserRouter>
            <div>
                {/* <nav>
                    <ul>
                        <li>
                            <Link to="/">Home</Link>
                        </li>
                        <li>
                            <Link to="/project-list">Project List</Link>
                        </li>
                    </ul>
                </nav> */}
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