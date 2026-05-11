import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CrudService } from '../services/crud.service';
import { Commentaire } from '../Entite/Commentaire.Entite';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-annonce-details',
  templateUrl: './annonce-details.component.html',
  styleUrls: ['./annonce-details.component.css']
})
export class AnnonceDetailsComponent {
  IsloggedIn:boolean
 isConnected=false;
  listComment: any=[];
  isComment:boolean=false;
  private _reflechComment=new Subject<void>();
  commentaire:Commentaire={
    comment:''
  }
  annonce:any= {}
  constructor(private service: CrudService,private router:Router,private activateRoute:ActivatedRoute) {}
  
    ngOnInit(): void {
      this.getAnnonce();
      this.getListComment();
      this._reflechComment.subscribe(() => {
        this.getListComment();
      });
    }

getAnnonce()
  {
    let id=this.activateRoute.snapshot.params['id'];
    this.service.getAnnonceByIdApi(id).subscribe((data:any)=>{
      this.annonce=data;
      console.log(data)
    })
  }
  addComment()
  {
    let rq:any={}
    rq.annoncesId=this.activateRoute.snapshot.params['id'];
    rq.adherantId=this.service.userDetails().id
    rq.comment=this.commentaire
    console.log("cn",this.commentaire)
    console.log("t",rq.comment)
  
    console.log(rq)
    this.service.addCommentaire(rq.adherantId,rq.annoncesId,this.commentaire).subscribe((data:any)=>{
       
      this._reflechComment.next();
      this.commentaire.comment = '';
    })
  }
  getListComment()
  {
    let id=this.activateRoute.snapshot.params['id'];
    this.service.getTop3Commentaire(id).subscribe((data:any)=>{
      this.listComment=data
      if(data.length<=0)
      this.isComment=false;
      else
      this.isComment=true
      console.log(data)
    })
  }
  


}
