package org.heco.volunteer;
import jakarta.persistence.*;
import java.time.Instant;
@Entity @Table(name="volunteer_applications")
public class VolunteerApplication {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false,length=150) private String fullName;
 @Column(nullable=false,length=254) private String email;
 @Column(length=40) private String phone;
 @Column(nullable=false,length=160) private String areaOfInterest;
 @Column(columnDefinition="TEXT") private String skills;
 @Column(columnDefinition="TEXT") private String message;
 @Column(nullable=false) private Instant createdAt=Instant.now();
 protected VolunteerApplication(){}
 public VolunteerApplication(String n,String e,String p,String a,String s,String m){fullName=n;email=e;phone=p;areaOfInterest=a;skills=s;message=m;}
 public Long getId(){return id;}
}
