import { List, Datagrid, TextField, EmailField, SelectField, Edit, SimpleForm, TextInput, SelectInput, Create, DateField } from 'react-admin';

const stages = [
    { id: 'Call Parent', name: 'Call Parent' },
    { id: 'Send Report', name: 'Send Report' },
    { id: 'Close Sales', name: 'Close Sales' },
    { id: 'Sustain', name: 'Sustain' },
];

export const ParentList = () => (
    <List>
        <Datagrid rowClick="edit">
            <TextField source="name" />
            <TextField source="phone" />
            <EmailField source="email" />
            <SelectField source="stage" choices={stages} />
            <DateField source="updated_at" />
        </Datagrid>
    </List>
);

export const ParentEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="name" />
            <TextInput source="phone" />
            <TextInput source="email" />
            <SelectInput source="stage" choices={stages} />
        </SimpleForm>
    </Edit>
);

export const ParentCreate = () => (
    <Create>
        <SimpleForm>
            <TextInput source="name" />
            <TextInput source="phone" />
            <TextInput source="email" />
            <SelectInput source="stage" choices={stages} defaultValue="Call Parent" />
        </SimpleForm>
    </Create>
);
