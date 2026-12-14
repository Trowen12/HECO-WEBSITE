package org.heco.publicapi;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.heco.contact.ContactMessage;
import org.heco.contact.ContactRepository;
import org.heco.volunteer.VolunteerApplication;
import org.heco.volunteer.VolunteerRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/public")
public class PublicSubmissionController {
 private final ContactRepository contacts; private final VolunteerRepository volunteers;
 public PublicSubmissionController(ContactRepository c,VolunteerRepository v){contacts=c;volunteers=v;}

 public record ContactRequest(@NotBlank @Size(max=150) String name,@NotBlank @Email @Size(max=254) String email,
   @NotBlank @Size(max=200) String subject,@NotBlank @Size(max=10000) String message) {}
 public record VolunteerRequest(@NotBlank @Size(max=150) String fullName,@NotBlank @Email @Size(max=254) String email,
   @Size(max=40) String phone,@NotBlank @Size(max=160) String areaOfInterest,@Size(max=10000) String skills,@Size(max=10000) String message) {}
 public record SubmissionResponse(String status) {}

 @PostMapping("/contact")
 @ResponseStatus(HttpStatus.CREATED)
 public SubmissionResponse contact(@Valid @RequestBody ContactRequest request) {
   try { contacts.save(new ContactMessage(request.name(),request.email(),request.subject(),request.message())); }
   catch(Exception ex){ throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR,"Unable to save enquiry"); }
   return new SubmissionResponse("received");
 }
 @PostMapping("/volunteers")
 @ResponseStatus(HttpStatus.CREATED)
 public SubmissionResponse volunteer(@Valid @RequestBody VolunteerRequest request) {
   try { volunteers.save(new VolunteerApplication(request.fullName(),request.email(),request.phone(),request.areaOfInterest(),request.skills(),request.message())); }
   catch(Exception ex){ throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR,"Unable to save application"); }
   return new SubmissionResponse("received");
 }
}
