namespace API.Entity;

public class AppUser
{
    public string id { get; set; } = Guid.NewGuid().ToString();
     public required string Displayname { get; set; }

     public required string  Email{ get; set; }



}
