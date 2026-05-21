create table Donation (
    First_name varchar(40) not null,
    Last_name varchar(40) not null,
    email varchar(50) not null unique,
    amount decimal(10, 2) not null,
    payment_method varchar(18) not null
);

SELECT VERSION();
SELECT DATABASE();
