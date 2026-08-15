package com.raviteja.dashboard.model;

public class Order {
    private Long id;
    private String customer;
    private Double amount;
    private String status;

    public Order(){}

    public Long getId(){ return id; }
    public void setId(Long id){ this.id = id; }
    public String getCustomer(){ return customer; }
    public void setCustomer(String customer){ this.customer = customer; }
    public Double getAmount(){ return amount; }
    public void setAmount(Double amount){ this.amount = amount; }
    public String getStatus(){ return status; }
    public void setStatus(String status){ this.status = status; }
}