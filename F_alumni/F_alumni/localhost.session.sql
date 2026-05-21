create table Donation (
    First_name varchar2(40) not null,
    Last_name varchar2(40) not null,
    email varchar2(50) not null unique,
    amount decimal(10, 2) not null,
    payment_method varchar2(18) not null
);