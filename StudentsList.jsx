import { message, Popconfirm, Space, Table } from 'antd';
import { useState } from 'react';

const StudentsList = () => {

    const columns = [
   {title: 'Id',dataIndex: 'id', key: 'id'},     
  {title: 'Image',dataIndex: 'image', key: 'image', render: (image) => ( 
         <img  src={image}
        alt="Student"
        width={50}
        height={50}
        style={{ borderRadius: '50%', objectFit: 'cover' }}/>
         ) },
  {title: 'Name',dataIndex: 'name', key: 'name', render: text => <a>{text}</a>,},
  {title: 'Age',dataIndex: 'age', key: 'age',},
  {title: 'Gender',key: 'gender', dataIndex: 'gender'},
  {title: 'Class',key: 'class', dataIndex: 'class'},
  {title: 'Roll No',key: 'roll_no', dataIndex: 'roll_no'},
  {title: 'Email',dataIndex: 'email', key: 'email',},
  {title: 'Action', key: 'action',render: (_, record) => (
      <Space size="middle">
        <a>Edit </a>
        <Popconfirm title= "Are you sure to delete this student?"
        onConfirm={() => handleDelete (record.id)}
        okText="Yes"
            cancelText="No"> 
            <a style={{ color: 'red' }}>Delete </a> 
        </Popconfirm>
      </Space>
    ),
  },
];
const [data, setData] = useState ( [
    {"id": 1,"name": "Ravi Patel","email": "ravi.patel@example.com","age": 17,"class": "12th Science", "gender": "Male","roll_no": "12SCI001","image": "https://randomuser.me/api/portraits/men/1.jpg" },
    {"id": 2,"name": "Sneha Shah","email": "sneha.shah@example.com","age": 18, "class": "12th Commerce", "gender": "Female","roll_no": "12COM002", "image": "https://randomuser.me/api/portraits/women/2.jpg" },
    {"id": 3,"name": "Amit Joshi", "email": "amit.joshi@example.com","age": 16,"class": "11th Science", "gender": "Male", "roll_no": "11SCI003","image": "https://randomuser.me/api/portraits/men/3.jpg"},
    {"id": 4,"name": "Kajal Mehta","email": "kajal.mehta@example.com","age": 15,"class": "10th", "gender": "Female","roll_no": "10GEN004","image": "https://randomuser.me/api/portraits/women/4.jpg"},
    {"id": 5,"name": "Manav Trivedi","email": "manav.trivedi@example.com","age": 19, "class": "BCA-1","gender": "Male","roll_no": "BCA1005","image": "https://randomuser.me/api/portraits/men/5.jpg" },
    { "id": 6,"name": "Dhara Solanki","email": "dhara.solanki@example.com","age": 20,"class": "BCom-2","gender": "Female","roll_no": "BCOM2006","image": "https://randomuser.me/api/portraits/women/6.jpg"},
    {"id": 7,"name": "Nirav Bhatt","email": "nirav.bhatt@example.com", "age": 21, "class": "BSc-3", "gender": "Male", "roll_no": "BSC3007","image": "https://randomuser.me/api/portraits/men/7.jpg" },
    {"id": 8,"name": "Rina Shah","email": "rina.shah@example.com","age": 18,"class": "12th Science","gender": "Female","roll_no": "12SCI008","image": "https://randomuser.me/api/portraits/women/8.jpg"},
    {"id": 9,"name": "Jay Mehta","email": "jay.mehta@example.com","age": 17,"class": "12th Science","gender": "Male","roll_no": "12SCI009","image": "https://randomuser.me/api/portraits/men/9.jpg"},
    {"id": 10,"name": "Priya Desai","email": "priya.desai@example.com", "age": 22,"class": "BA-3","gender": "Female","roll_no": "BA3010","image": "https://randomuser.me/api/portraits/women/10.jpg"
    },
    {
      "id": 11,
      "name": "Harshil Vora",
      "email": "harshil.vora@example.com",
      "age": 17,
      "class": "12th Science",
      "gender": "Male",
      "roll_no": "12SCI011",
      "image": "https://randomuser.me/api/portraits/men/11.jpg"
    },
    {
      "id": 12,
      "name": "Pooja Rana",
      "email": "pooja.rana@example.com",
      "age": 16,
      "class": "11th Commerce",
      "gender": "Female",
      "roll_no": "11COM012",
      "image": "https://randomuser.me/api/portraits/women/12.jpg"
    },
    {
      "id": 13,
      "name": "Yash Shah",
      "email": "yash.shah@example.com",
      "age": 20,
      "class": "BCA-2",
      "gender": "Male",
      "roll_no": "BCA2013",
      "image": "https://randomuser.me/api/portraits/men/13.jpg"
    },
    {
      "id": 14,
      "name": "Neha Joshi",
      "email": "neha.joshi@example.com",
      "age": 21,
      "class": "BSc-3",
      "gender": "Female",
      "roll_no": "BSC3014",
      "image": "https://randomuser.me/api/portraits/women/14.jpg"
    },
    {
      "id": 15,
      "name": "Devansh Mehta",
      "email": "devansh.mehta@example.com",
      "age": 18,
      "class": "12th Commerce",
      "gender": "Male",
      "roll_no": "12COM015",
      "image": "https://randomuser.me/api/portraits/men/15.jpg"
    },
    {
      "id": 16,
      "name": "Komal Patel",
      "email": "komal.patel@example.com",
      "age": 19,
      "class": "BBA-1",
      "gender": "Female",
      "roll_no": "BBA1016",
      "image": "https://randomuser.me/api/portraits/women/16.jpg"
    },
    {
      "id": 17,
      "name": "Rohan Desai",
      "email": "rohan.desai@example.com",
      "age": 22,
      "class": "BCom-3",
      "gender": "Male",
      "roll_no": "BCOM3017",
      "image": "https://randomuser.me/api/portraits/men/17.jpg"
    },
    {
      "id": 18,
      "name": "Megha Shah",
      "email": "megha.shah@example.com",
      "age": 17,
      "class": "12th Science",
      "gender": "Female",
      "roll_no": "12SCI018",
      "image": "https://randomuser.me/api/portraits/women/18.jpg"
    },
    {
      "id": 19,
      "name": "Parth Bhatt",
      "email": "parth.bhatt@example.com",
      "age": 18,
      "class": "12th Commerce",
      "gender": "Male",
      "roll_no": "12COM019",
      "image": "https://randomuser.me/api/portraits/men/19.jpg"
    },
    {
      "id": 20,
      "name": "Jinal Trivedi",
      "email": "jinal.trivedi@example.com",
      "age": 16,
      "class": "11th Science",
      "gender": "Female",
      "roll_no": "11SCI020",
      "image": "https://randomuser.me/api/portraits/women/20.jpg"
    }
]);

   const handleDelete = (id) => {
    setData ( (prev) => prev.filter ((item) => item.id !==id) );
    message.success('Student deleted Successfully!');
   }

   return (
    <div>
        <h1> Database </h1>
         <br /><Table columns={columns} dataSource={data} /> 
     </div>
    
    )
}

export default StudentsList;