import { List, Datagrid, TextField, DateField, BooleanField, Edit, SimpleForm, TextInput, DateInput, BooleanInput, Create, FunctionField } from 'react-admin';

const isOverdue = (record: any) => {
    if (!record.due_date || record.is_completed) return false;
    return new Date(record.due_date) < new Date();
};

export const TaskList = () => (
    <List>
        <Datagrid rowClick="edit" rowStyle={record => isOverdue(record) ? { backgroundColor: 'rgba(255, 0, 0, 0.1)' } : undefined}>
            <TextField source="title" />
            <DateField source="due_date" />
            <BooleanField source="is_completed" />
            <FunctionField label="Status" render={(record: any) => isOverdue(record) ? 'Overdue' : (record.is_completed ? 'Completed' : 'Pending')} />
        </Datagrid>
    </List>
);

export const TaskEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="title" />
            <TextInput source="description" multiline />
            <DateInput source="due_date" />
            <BooleanInput source="is_completed" />
        </SimpleForm>
    </Edit>
);

export const TaskCreate = () => (
    <Create>
        <SimpleForm>
            <TextInput source="title" />
            <TextInput source="description" multiline />
            <DateInput source="due_date" />
            <BooleanInput source="is_completed" defaultValue={false} />
        </SimpleForm>
    </Create>
);
