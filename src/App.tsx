import { Admin, Resource } from 'react-admin';
import { dataProvider, authProvider } from './providers/supabaseProvider';
import { ParentList, ParentEdit, ParentCreate } from './resources/parents';
import { TaskList, TaskEdit, TaskCreate } from './resources/tasks';
import { NoteList, NoteEdit, NoteCreate } from './resources/notes';
import { darkTheme, lightTheme } from './theme';
import PeopleIcon from '@mui/icons-material/People';
import TaskIcon from '@mui/icons-material/Task';
import NoteIcon from '@mui/icons-material/Note';

export const App = () => (
  <Admin
    dataProvider={dataProvider}
    authProvider={authProvider}
    theme={lightTheme}
    darkTheme={darkTheme}
    defaultTheme="dark"
  >
    <Resource name="parents" list={ParentList} edit={ParentEdit} create={ParentCreate} icon={PeopleIcon} />
    <Resource name="tasks" list={TaskList} edit={TaskEdit} create={TaskCreate} icon={TaskIcon} />
    <Resource name="notes" list={NoteList} edit={NoteEdit} create={NoteCreate} icon={NoteIcon} />
  </Admin>
);

export default App;
