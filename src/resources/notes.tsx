import { List, Datagrid, TextField, DateField, Edit, SimpleForm, TextInput, Create } from 'react-admin';

export const NoteList = () => (
    <List>
        <Datagrid rowClick="edit">
            <TextField source="content" />
            <DateField source="created_at" />
        </Datagrid>
    </List>
);

export const NoteEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="content" multiline fullWidth />
        </SimpleForm>
    </Edit>
);

export const NoteCreate = () => (
    <Create>
        <SimpleForm>
            <TextInput source="content" multiline fullWidth />
        </SimpleForm>
    </Create>
);
